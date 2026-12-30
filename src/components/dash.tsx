"use client";

import { useEffect, useState } from "react";
import { Switch } from "@/components/switch";

type Mood = "off" | "waiting" | "running";

const OPEN =
  "M9.85 8.75a1.15 1.15 0 0 1 2.3 0v2.5a1.15 1.15 0 0 1-2.3 0ZM13.85 8.75a1.15 1.15 0 0 1 2.3 0v2.5a1.15 1.15 0 0 1-2.3 0Z";
const SHUT = "M9.6 9.4h2.8v1.2h-2.8ZM13.6 9.4h2.8v1.2h-2.8Z";
const REST = { streaks: [4, 1.5, 3], bounce: 0, eyes: OPEN, ms: 4000 };

/** The app's own frames: where the three streaks start, the bounce, the eyes, and how long each one shows. */
const FRAMES: Record<Mood, (typeof REST)[]> = {
  off: [{ ...REST, eyes: SHUT }],
  waiting: [REST, { ...REST, eyes: SHUT, ms: 150 }],
  running: [
    { ...REST, ms: 100 },
    { streaks: [1.5, 3, 4.5], bounce: -0.7, eyes: OPEN, ms: 100 },
    { streaks: [3, 4.5, 1.5], bounce: 0, eyes: OPEN, ms: 100 },
    { streaks: [4.5, 3, 1.5], bounce: 0.7, eyes: OPEN, ms: 100 },
  ],
};

/** Dash, the runner in Codex Continue's menu bar icon. */
export function Dash({ mood = "waiting", className }: { mood?: Mood; className: string }) {
  const [step, setStep] = useState(0);
  const frames = FRAMES[mood];
  const { streaks, bounce, eyes, ms } = frames[step % frames.length];

  useEffect(() => {
    if (frames.length === 1 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const next = setTimeout(() => setStep(step + 1), ms);
    return () => clearTimeout(next);
  }, [frames, step, ms]);

  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden className={className}>
      <path
        transform={`translate(0 ${bounce})`}
        fillRule="evenodd"
        d={`M10 3H13A7 7 0 0 1 13 17H8Q6 17 6 15H${streaks[2]}A1.3 1.3 0 0 1 ${streaks[2]} 12.4H6V11H${streaks[1]}A1.3 1.3 0 0 1 ${streaks[1]} 8.4H5L6 6H${streaks[0]}A1.3 1.3 0 0 1 ${streaks[0]} 3.4Z${eyes}`}
      />
    </svg>
  );
}

/** Dash waits for the limit, then runs. */
export function DashStates() {
  const [reset, setReset] = useState(false);
  return (
    <div className="relative grid justify-items-center gap-6 rounded-2xl bg-[#1fcb6b] px-4 pb-24 pt-12 text-[#07170e] sm:pt-16">
      <Dash mood={reset ? "running" : "waiting"} className="size-40 sm:size-52" />
      <p aria-live="polite" className="text-center text-lg font-medium">
        {reset ? "Sending “continue”" : "Waiting for the limit to reset"}
      </p>
      <Switch label="Limit reset" on={reset} change={setReset} />
    </div>
  );
}
