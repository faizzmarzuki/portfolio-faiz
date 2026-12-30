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

test("skips plays made by the site's own player", async () => {
  setUp();
  let items = [song("replayed"), { ...song("chosen"), context: { type: "playlist" } }];
  globalThis.fetch = async () => Response.json({ access_token: "abc", items });
  assert.equal((await getLastPlayed()).name, "chosen");
  items = [song("replayed")];
  assert.equal((await getLastPlayed()).name, "replayed");
});

test("the song playing now wins, unless this site is playing it", async () => {
  setUp();
  const playing = { is_playing: true, currently_playing_type: "track", context: { type: "playlist" }, item: song("live").track };
  const ask = async (current) => {
    globalThis.fetch = async (url) =>
      url.includes("currently-playing")
        ? current ? Response.json(current) : new Response(null, { status: 204 })
        : Response.json({ access_token: "abc", items: [{ ...song("last"), context: {} }] });
    const { name, now } = await getLastPlayed();
    return `${name} ${now}`;
  };
  assert.equal(await ask(playing), "live true");
  assert.equal(await ask({ ...playing, context: null }), "last false");
  assert.equal(await ask({ ...playing, is_playing: false }), "last false");
  assert.equal(await ask({ ...playing, currently_playing_type: "episode", item: null }), "last false");
  assert.equal(await ask(null), "last false");
});

test("an expired sign-in or an empty history gives null", async () => {
  setUp();
  globalThis.fetch = async () => new Response("{}", { status: 400 });
  assert.equal(await getLastPlayed(), null);
  globalThis.fetch = async () => Response.json({ access_token: "abc", items: [] });
  assert.equal(await getLastPlayed(), null);
});
