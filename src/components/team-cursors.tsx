"use client";

import { animate, motion, useMotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Cursor, Speech } from "@/components/canvas-tools";
import { chatter } from "@/constant/const";
import { pickLine, pickSpot, ROOM, type Spot } from "@/lib/roam";

/** Eddy, Lou and Pal wander the screen and say what they think. Desktop only, off with reduced motion. */
export function TeamCursors() {
  const spots = useRef<(Spot | null)[]>(chatter.map(() => null));
  const [on, setOn] = useState(false);

  useEffect(() => {
    const allowed = matchMedia("(min-width: 1000px) and (prefers-reduced-motion: no-preference)");
    const update = () => setOn(allowed.matches);
    update();
    allowed.addEventListener("change", update);
    return () => allowed.removeEventListener("change", update);
  }, []);

  return on && chatter.map((_, i) => <Wanderer key={i} index={i} spots={spots.current} />);
}

function Wanderer({ index, spots }: { index: number; spots: (Spot | null)[] }) {
  const { name, color, lines } = chatter[index];
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [here, setHere] = useState(false);
  const [line, setLine] = useState<string | null>(null);

  useEffect(() => {
    let gone = false;
    const sleep = (ms: number) =>
      new Promise<void>((done) => setTimeout(() => !gone && done(), ms)); // Never resumes once gone.
    const next = () => {
      const others = spots.filter((spot, i): spot is Spot => spot !== null && i !== index);
      const faiz = document.querySelector(".faiz-cursor")!.getBoundingClientRect();
      // On the right half Faiz's bubble opens to the left.
      others.push({ x: faiz.left > innerWidth / 2 ? faiz.right - ROOM.width : faiz.left, y: faiz.top });
      return (spots[index] = pickSpot(innerWidth, innerHeight, others));
    };

    const wander = async () => {
      await sleep(3000 + index * 3500); // Take turns arriving.
      const start = next();
      x.set(start.x);
      y.set(start.y);
      setHere(true);
      let last: string | null = null;
      while (!gone) {
        const to = next();
        const glide = { duration: 1.4 + Math.random(), ease: [0.65, 0, 0.35, 1] as const };
        await Promise.all([animate(x, to.x, glide), animate(y, to.y, glide)]);
        await sleep(300);
        last = pickLine(lines, last);
        setLine(last);
        await sleep(2200 + last.length * 45); // Longer lines stay longer.
        setLine(null);
        await sleep(1500 + Math.random() * 3000);
      }
    };
    wander();
    return () => {
      gone = true;
      x.stop();
      y.stop();
      spots[index] = null;
    };
  }, [index, lines, spots, x, y]);

  return (
    <motion.div
      aria-hidden
      className={`team-cursor pointer-events-none fixed left-0 top-0 z-20 transition-opacity duration-300 ${here ? "" : "opacity-0"}`}
      style={{ x, y, viewTransitionName: `cursor-${index}` }}
    >
      <Cursor name={name} color={color} />
      <Speech line={line} color={color} />
    </motion.div>
  );
}
