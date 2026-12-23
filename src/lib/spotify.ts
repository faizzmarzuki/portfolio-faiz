export type Track = { uri: string; name: string; artist: string };

type Played = {
  items: { track: { uri: string; name: string; is_local: boolean; artists: { name: string }[] } }[];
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

    const res = await fetch("https://api.spotify.com/v1/me/player/recently-played?limit=10", {
      headers: { Authorization: `Bearer ${access_token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) throw new Error(`recently played answered ${res.status}`);
    // Local files have no Spotify page, so visitors could not play them.
    const track = ((await res.json()) as Played).items.find((i) => !i.track.is_local)?.track;
    return track
      ? { uri: track.uri, name: track.name, artist: track.artists.map((a) => a.name).join(", ") }
      : null;
  } catch (error) {
    console.error("Spotify:", error instanceof Error ? error.message : error);
    return null;
  }
}
