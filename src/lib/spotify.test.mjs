import assert from "node:assert/strict";
import test from "node:test";
import { getLastPlayed } from "./spotify.ts";

const song = (name, is_local = false) => ({
  track: { uri: `spotify:track:${name}`, name, is_local, artists: [{ name: "A" }, { name: "B" }] },
});
const setUp = () =>
  Object.assign(process.env, {
    SPOTIFY_CLIENT_ID: "id",
    SPOTIFY_CLIENT_SECRET: "secret",
    SPOTIFY_REFRESH_TOKEN: "refresh",
  });

test("no keys means no request and no song", async () => {
  globalThis.fetch = () => assert.fail("should not call Spotify");
  assert.equal(await getLastPlayed(), null);
});

test("returns the newest song that visitors can play", async () => {
  setUp();
  globalThis.fetch = async (url, init) => {
    if (url.includes("/api/token")) return Response.json({ access_token: "abc" });
    assert.equal(init.headers.Authorization, "Bearer abc");
    if (url.includes("currently-playing")) return new Response("{}", { status: 403 });
    return Response.json({ items: [song("local", true), song("bags")] });
  };
  assert.deepEqual(await getLastPlayed(), { uri: "spotify:track:bags", name: "bags", artist: "A, B", now: false });
});

test("follows Faiz's own plays and skips repeats by the site's player", async () => {
  setUp();
  const from = (name) => ({ ...song(name), context: { type: "playlist" } });
  const on = (play, is_playing = true) => ({ is_playing, currently_playing_type: "track", context: play.context ?? null, item: play.track });
  const ask = async (current, items) => {
    globalThis.fetch = async (url) =>
      url.includes("currently-playing")
        ? current ? Response.json(current) : new Response(null, { status: 204 })
        : Response.json({ access_token: "abc", items });
    const { name, now } = await getLastPlayed();
    return `${name} ${now}`;
  };
  assert.equal(await ask(on(from("a")), [from("b")]), "a true");
  assert.equal(await ask(on(song("a")), [from("b")]), "a true", "started on its own");
  assert.equal(await ask(on(song("a"), false), [from("b")]), "a false", "paused");
  assert.equal(await ask(on(song("a")), [song("a"), from("b")]), "a true", "already in the history while it plays");
  assert.equal(await ask(on(song("old")), [song("old"), from("b"), song("old")]), "b false", "the site repeats an old song");
  assert.equal(await ask({ is_playing: true, currently_playing_type: "episode", context: null, item: null }, [from("b")]), "b false");
  assert.equal(await ask(null, [song("old"), from("b"), song("old")]), "b false");
});

test("an expired sign-in or an empty history gives null", async () => {
  setUp();
  globalThis.fetch = async () => new Response("{}", { status: 400 });
  assert.equal(await getLastPlayed(), null);
  globalThis.fetch = async () => Response.json({ access_token: "abc", items: [] });
  assert.equal(await getLastPlayed(), null);
});
