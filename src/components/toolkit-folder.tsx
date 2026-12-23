"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { mountToolkit } from "@/lib/toolkit-scene";

// x, y and tilt are where each icon lands when the folder is open.
const tools = [
  { name: "Figma", icon: "figma", width: 88, x: -168, y: -12, tilt: -13 },
  { name: "MacBook", icon: "macbook", width: 96, x: -84, y: -34, tilt: -6 },
  { name: "Claude Code", icon: "claude", width: 92, x: 0, y: -44, tilt: 0 },
  { name: "ChatGPT", icon: "chatgpt", width: 88, x: 84, y: -34, tilt: 6 },
  { name: "Spotify", icon: "spotify", width: 88, x: 168, y: -12, tilt: 13 },
];

export function ToolkitFolder() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLButtonElement>(null);
  const host = useRef<HTMLSpanElement>(null);
  const scene = useRef<ReturnType<typeof mountToolkit> | null>(null);

  useEffect(() => {
    const el = root.current!;
    let cancelled = false;

    // three.js is heavy, so fetch it only when the folder is about to be seen.
    const near = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        try {
          const { mountToolkit } = await import("@/lib/toolkit-scene");
          if (cancelled) return;
          scene.current = mountToolkit(
            host.current!,
            Array.from(el.querySelectorAll<HTMLElement>("[data-icon]"))
          );
          el.dataset.ready = "";
        } catch (error) {
          console.warn("3D toolkit unavailable, keeping the images.", error);
        }
      },
      { rootMargin: "400px" }
    );
    near.observe(el);

    return () => {
      cancelled = true;
      near.disconnect();
      scene.current?.dispose();
      scene.current = null;
      delete el.dataset.ready;
    };
  }, []);

  useEffect(() => {
    if (open) scene.current?.spin();
  }, [open]);

  return (
    <button
      ref={root}
      type="button"
      className="folder"
      data-open={open}
      aria-expanded={open}
      aria-label={`Toolkit: ${tools.map((t) => t.name).join(", ")}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={() => setOpen(false)}
      // A mouse click would only fight the hover; touch and keyboard toggle.
      onClick={(e) => {
        const type = (e.nativeEvent as PointerEvent).pointerType;
        if (type !== "mouse") setOpen(!open);
      }}
    >
      <span className="folder__back" />
      <span ref={host} className="folder__canvas" />
      {tools.map(({ name, icon, width, x, y, tilt }, i) => (
        <span
          key={name}
          className="folder__item"
          style={
            { "--i": i, "--w": `${width}px`, "--x": `${x}px`, "--y": `${y}px`, "--r": `${tilt}deg` } as CSSProperties
          }
        >
          <Image
            src={`/tools/${icon}.webp`}
            alt=""
            width={280}
            height={280}
            unoptimized
            data-icon={icon}
          />
          <span className="folder__name">{name}</span>
        </span>
      ))}
      <span className="folder__front">
        <span className="text-base font-medium">Toolkit</span>
        <span className="text-sm opacity-80">{tools.length} items</span>
      </span>
    </button>
  );
}
