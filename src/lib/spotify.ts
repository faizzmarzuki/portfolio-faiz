/** `now` is true while Faiz is listening to it. */
export type Track = { uri: string; name: string; artist: string; now: boolean };

type Song = { uri: string; name: string; is_local: boolean; artists: { name: string }[] };
type Played = { items: { context: object | null; track: Song }[] };
type Playing = { is_playing: boolean; context: object | null; currently_playing_type: string; item: Song | null };

// The song playing on Faiz's Spotify, else the last one played, or null when it is not set up or not reachable.
export async function getLastPlayed(): Promise<Track | null> {
  const {
    SPOTIFY_CLIENT_ID: id,
    SPOTIFY_CLIENT_SECRET: secret,
    SPOTIFY_REFRESH_TOKEN: refresh,
  } = process.env;
  if (!id || !secret || !refresh) return null;

  try {
    const auth = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: { Authorization: `Basic ${btoa(`${id}:${secret}`)}` },
      body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refresh }),
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    // shortcut: the refresh token dies 6 months after sign-in, rerun `npm run spotify` then.
    if (!auth.ok) throw new Error(`token request answered ${auth.status}`);
    const { access_token } = await auth.json();

    const ask = (path: string) =>
      fetch(`https://api.spotify.com/v1/me/player/${path}`, {
        headers: { Authorization: `Bearer ${access_token}` },
        cache: "no-store",
        signal: AbortSignal.timeout(3000),
      });
    const [current, recent] = await Promise.all([
      // Only an extra: 204 when nothing plays, 401 or 403 when the sign-in does not cover it.
      ask("currently-playing").then((res) => (res.status === 200 ? (res.json() as Promise<Playing>) : null)).catch(() => null),
      ask("recently-played?limit=50"),
    ]);

    // The player on this site also plays on Faiz's account when Faiz opens the page, always without a context
    // (playlist, album...). Counting those plays would keep the same song forever.
    // shortcut: a song Faiz starts on its own can lack a context too and is skipped, compare with the shown song if that matters.
    if (current?.is_playing && current.context && current.currently_playing_type === "track" && current.item && !current.item.is_local)
      return toTrack(current.item, true);

    if (!recent.ok) throw new Error(`recently played answered ${recent.status}`);
    // Local files have no Spotify page, so visitors could not play them.
    const songs = ((await recent.json()) as Played).items.filter((i) => !i.track.is_local);
    const last = (songs.find((i) => i.context) ?? songs[0])?.track;
    return last ? toTrack(last, false) : null;
  } catch (error) {
    console.error("Spotify:", error instanceof Error ? error.message : error);
    return null;
  }
}

const toTrack = (song: Song, now: boolean): Track => ({
  uri: song.uri,
  name: song.name,
  artist: song.artists.map((a) => a.name).join(", "),
  now,
});
