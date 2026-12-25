"use client";

import { IconPlayerPauseFilled, IconPlayerPlayFilled } from "@tabler/icons-react";
import { type ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { frame, shotAt } from "@/lib/film";

export type Shot = {
  length: number;
  /** `data-film` name of what the camera frames, the space around it and the largest zoom. */
  look: string;
  pad: number;
  max: number;
  /** `data-film` name of what the cursor goes to. */
  cursor: string;
  click?: boolean;
  caption: string;
};

const WIDTH = 1152;
const HEIGHT = 640;
const BAR = 44; // Strip the camera leaves free for the caption and the pause button.

/** A screen recording that isn't one: a product's real screens, played live under a moving camera. */
export function Film<Name extends string>({
  shots,
  still,
  label,
  scene,
  children,
}: {
  shots: Record<Name, Shot>;
  /** Shot that opens the film, paused, for visitors who turned animations off. */
  still: NoInfer<Name>;
  label: string;
  /** CSS background behind the product. */
  scene: string;
  children: (name: Name, into: number) => ReactNode;
}) {
  const names = Object.keys(shots) as Name[];
  const lengths = names.map((name) => shots[name].length);
  const total = lengths.reduce((sum, length) => sum + length, 0);
  const stillAt = lengths.slice(0, names.indexOf(still)).reduce((sum, length) => sum + length, 0);

  const view = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [camera, setCamera] = useState({ scale: 0.9, x: 0, y: 0 });
  const [pointer, setPointer] = useState({ x: WIDTH * 0.7, y: 420 });

  const { index, into } = shotAt(lengths, time);
  const name = names[index];
  const now = shots[name];
  const pressed = !!now.click && into > now.length - 420;

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setTime(stillAt);
    else setPlaying(true);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(view.current!);
    return () => observer.disconnect();
  }, [stillAt]);

  useEffect(() => {
    if (!playing || !visible) return;
    const clock = setInterval(() => setTime((t) => (t + 50) % total), 50);
    return () => clearInterval(clock);
  }, [playing, visible, total]);

  // Targets are measured on the page, so the camera follows the layout instead of fixed numbers.
  const aim = useCallback(() => {
    const stage = view.current!;
    const box = world.current!.getBoundingClientRect();
    const zoom = box.width / WIDTH;
    const find = (target: string) => {
      const el = world.current!.querySelector(`[data-film="${target}"]`) ?? world.current!;
      const at = el.getBoundingClientRect();
      return { x: (at.left - box.left) / zoom, y: (at.top - box.top) / zoom, width: at.width / zoom, height: at.height / zoom };
    };
    const { look, pad, max, cursor } = shots[name];
    setCamera(frame({ width: stage.clientWidth, height: stage.clientHeight - BAR }, { width: WIDTH, height: HEIGHT }, find(look), pad, max));
    const to = find(cursor);
    setPointer({ x: to.x + to.width * 0.55, y: to.y + to.height * 0.6 });
  }, [name, shots]);

  useLayoutEffect(() => {
    aim();
    const observer = new ResizeObserver(aim);
    observer.observe(view.current!);
    return () => observer.disconnect();
  }, [aim]);

  return (
    <div ref={view} className="film">
      <div
        role="img"
        aria-label={label}
        className="absolute inset-0"
      >
        <div aria-hidden className="film__scene" style={{ backgroundImage: scene, scale: 1 + camera.scale * 0.06 }} />
        <div
          ref={world}
          aria-hidden
          className="film__world"
          style={{ transform: `translate(${camera.x}px, ${camera.y}px) scale(${camera.scale})` }}
        >
          {children(name, into)}
          <span className="film__pointer" style={{ transform: `translate(${pointer.x}px, ${pointer.y}px)` }}>
            <span className="block origin-top-left transition-transform duration-200" style={{ transform: `scale(${(pressed ? 1.05 : 1.35) / camera.scale})` }}>
              {pressed && <span className="film__ripple" />}
              <svg width="20" height="22" viewBox="0 0 18 20" fill="#0d0d0d" stroke="#fff" strokeWidth="1.5">
                <path d="M1.5 1.5l14 6.2-6 2.1-2.6 6z" strokeLinejoin="round" />
              </svg>
            </span>
          </span>
        </div>
      </div>

      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 sm:inset-x-4 sm:bottom-4">
        <span aria-hidden key={now.caption} className="film-in panel rounded-full px-3 py-1.5 text-[13px] font-medium">
          {now.caption}
        </span>
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Pause the demo" : "Play the demo"}
          className="panel grid size-9 shrink-0 place-items-center rounded-full"
        >
          {playing ? <IconPlayerPauseFilled size={15} /> : <IconPlayerPlayFilled size={15} />}
        </button>
      </div>
      <span aria-hidden className="film__progress" style={{ transform: `scaleX(${time / total})` }} />
    </div>
  );
}
