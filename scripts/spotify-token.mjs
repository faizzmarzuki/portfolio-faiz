// Signs in to Spotify once and saves SPOTIFY_REFRESH_TOKEN in .env.local. Run: npm run spotify
import { randomUUID } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";

const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret } = process.env;
if (!id || !secret) {
  console.error("Put SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env.local first.");
  process.exit(1);
}

const redirect_uri = "http://127.0.0.1:8888/callback";
const state = randomUUID();

const server = createServer(async (req, res) => {
  const url = new URL(req.url, redirect_uri);
  if (url.pathname !== "/callback") return res.writeHead(404).end();
  if (url.searchParams.get("state") !== state) return res.writeHead(400).end("Wrong state");

  const code = url.searchParams.get("code");
  const reply = code && (await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { Authorization: `Basic ${btoa(`${id}:${secret}`)}` },
    body: new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri }),
  }).catch(() => null));

  if (reply?.ok) {
    const { refresh_token, access_token } = await reply.json();
    const rest = readFileSync(".env.local", "utf8").replace(/^SPOTIFY_REFRESH_TOKEN=.*\n?/m, "").trimEnd();
    writeFileSync(".env.local", `${rest}\nSPOTIFY_REFRESH_TOKEN=${refresh_token}\n`);
    res.end("Done. You can close this tab.");
    console.log("Saved SPOTIFY_REFRESH_TOKEN in .env.local. It lasts 6 months.");
    // Shows a wrong account, or a history that stopped, before the token goes to Vercel.
    const ask = (path) => fetch(`https://api.spotify.com/v1/me${path}`, { headers: { Authorization: `Bearer ${access_token}` } })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`Spotify answered ${r.status}`))));
    try {
      const [me, played] = await Promise.all([ask(""), ask("/player/recently-played?limit=5")]);
      console.log(`\nSigned in as: ${me.display_name} (${me.id})\nLast songs Spotify recorded:`);
      for (const { track, played_at } of played.items) console.log(`  ${new Date(played_at).toLocaleString()}  ${track.name}, ${track.artists[0].name}`);
      if (!played.items.length) console.log("  none");
    } catch (error) {
      console.error("Could not read the account:", error.message);
    }
  } else {
    res.end("Spotify said no. Check the terminal.");
    console.error("Failed:", url.searchParams.get("error") ?? reply?.status ?? "could not reach Spotify");
    process.exitCode = 1;
  }
  server.close();
  server.closeAllConnections();
});

server.listen(8888, "127.0.0.1", () => {
  const query = new URLSearchParams({
    client_id: id, response_type: "code", redirect_uri, state, scope: "user-read-recently-played user-read-currently-playing",
    show_dialog: "true", // names the signed-in account, with a link to switch
  });
  console.log(`Open this link and allow access:\n\nhttps://accounts.spotify.com/authorize?${query}\n`);
});
