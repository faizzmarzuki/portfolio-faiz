"use client";

import { IconPlayerPauseFilled, IconPlayerPlayFilled } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Track } from "@/lib/spotify";

type Controller = {
  play(): void;
  togglePlay(): void;
  destroy(): void;
  addListener(event: "ready", cb: () => void): void;
  addListener(event: "playback_update", cb: (e: { data: { isPaused: boolean } }) => void): void;
};
type SpotifyApi = {
  createController(
    el: HTMLElement,
    options: { uri: string; width: string; height: number },
    cb: (controller: Controller) => void
  ): void;
};
declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyApi) => void;
  }
}

let api: Promise<SpotifyApi> | undefined;
function loadApi() {
  return (api ??= new Promise((resolve) => {
    window.onSpotifyIframeApiReady = resolve;
    const script = document.createElement("script");
    script.src = "https://open.spotify.com/embed/iframe-api/v1";
    script.async = true;
    document.body.append(script);
  }));
}

export function LastPlayed() {
  // undefined while asking, null when Spotify has no answer.
  const [track, setTrack] = useState<Track | null>();
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<Controller | null>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const started = useRef(false);
  const busy = useRef(false);

  // Asked from the browser: a song saved inside the page would be the one from an earlier visit.
  useEffect(() => {
    const ask = () => {
      if (document.hidden || busy.current) return; // Never swap the song a visitor is listening to.
      fetch("/api/last-played")
        .then((res) => (res.ok ? res.json() : null))
        .catch(() => null)
        .then((next: Track | null) => {
          if (!busy.current) setTrack((shown) => next ?? shown ?? null);
        });
    };
    ask();
    const clock = setInterval(ask, 30_000);
    document.addEventListener("visibilitychange", ask);
    return () => {
      clearInterval(clock);
      document.removeEventListener("visibilitychange", ask);
    };
  }, []);

  const uri = track?.uri;
  const now = track?.now;
  useEffect(() => {
    if (!uri) return;
    let gone = false;
    const waiting = new AbortController();
    // Only the first song starts by itself, and none while Faiz listens: on Faiz's own screen it would cut that music off.
    if (now || started.current) waiting.abort();
    started.current = true;
    // Spotify swaps this element for its iframe, so React must not own it.
    const slot = host.current!.appendChild(document.createElement("div"));

    loadApi().then((spotify) => {
      if (gone) return;
      spotify.createController(slot, { uri, width: "100%", height: 80 }, (c) => {
        if (gone) return c.destroy();
        player.current = c;
        c.addListener("ready", () => {
          setReady(true);
          if (!waiting.signal.aborted) c.play();
        });
        c.addListener("playback_update", ({ data }) => {
          busy.current = !data.isPaused;
          setPlaying(!data.isPaused);
          if (!data.isPaused) waiting.abort(); // It started: never restart it after a pause.
        });
      });
    });

    // Browsers mute pages until the visitor does something, so try again on their first click or key.
    const start = (e: Event) => {
      if ((e.target as Element).closest?.("[data-song]")) return;
      player.current?.play();
    };
    addEventListener("click", start, { signal: waiting.signal });
    addEventListener("keydown", start, { signal: waiting.signal });

    return () => {
      gone = true;
      waiting.abort();
      player.current?.destroy();
      player.current = null;
      busy.current = false;
      host.current?.replaceChildren();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `now` turning off must not reload the same song.
  }, [uri]);

  if (track === null) return null;

  const Icon = playing ? IconPlayerPauseFilled : IconPlayerPlayFilled;
  return (
    <div className="surface mt-3 p-4">
      <p className="mb-3 text-sm text-soft">{now ? "Playing now on my Spotify" : "Last played on my Spotify"}</p>
      {/* A dark page would paint white corners behind the light iframe. */}
      <div ref={host} className="h-20 [color-scheme:light]" />
      {/* Reveal animates an ancestor, which would trap a fixed button inside this card. */}
      {ready && track && createPortal(
        <button
          data-song
          type="button"
          onClick={() => player.current?.togglePlay()}
          aria-label={`${playing ? "Pause" : "Play"} ${track.name} by ${track.artist}`}
          className="surface fixed left-4 top-4 z-40 flex h-10 max-w-56 items-center gap-2 px-3 text-sm font-medium"
        >
          <Icon size={16} className="shrink-0" />
          <span className="truncate max-sm:hidden">{track.name}</span>
        </button>,
        document.body
      )}
    </div>
  );
}
