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
    const { refresh_token } = await reply.json();
    const rest = readFileSync(".env.local", "utf8").replace(/^SPOTIFY_REFRESH_TOKEN=.*\n?/m, "").trimEnd();
    writeFileSync(".env.local", `${rest}\nSPOTIFY_REFRESH_TOKEN=${refresh_token}\n`);
    res.end("Done. You can close this tab.");
    console.log("Saved SPOTIFY_REFRESH_TOKEN in .env.local. It lasts 6 months.");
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
    client_id: id, response_type: "code", redirect_uri, state, scope: "user-read-recently-played",
  });
  console.log(`Open this link and allow access:\n\nhttps://accounts.spotify.com/authorize?${query}\n`);
});
