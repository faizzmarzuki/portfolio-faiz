export type Track = { uri: string; name: string; artist: string };

type Played = {
  items: { context: object | null; track: { uri: string; name: string; is_local: boolean; artists: { name: string }[] } }[];
};

// The last song played on Faiz's Spotify, or null when it is not set up or not reachable.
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

    const res = await fetch("https://api.spotify.com/v1/me/player/recently-played?limit=50", {
      headers: { Authorization: `Bearer ${access_token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) throw new Error(`recently played answered ${res.status}`);
    // Local files have no Spotify page, so visitors could not play them.
    const songs = ((await res.json()) as Played).items.filter((i) => !i.track.is_local);
    // The player on this site adds the song it shows to Faiz's history when Faiz opens the page, always without a
    // context (playlist, album...). Counting those plays would keep the same song forever.
    // shortcut: a song Faiz starts on its own can lack a context too and is skipped, compare with the shown song if that matters.
    const track = (songs.find((i) => i.context) ?? songs[0])?.track;
    return track
      ? { uri: track.uri, name: track.name, artist: track.artists.map((a) => a.name).join(", ") }
      : null;
  } catch (error) {
    console.error("Spotify:", error instanceof Error ? error.message : error);
    return null;
  }
}
