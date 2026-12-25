"use client";

import {
  IconActivity,
  IconCircleCheck,
  IconLoader2,
  IconMessage,
  IconPlayerPlayFilled,
  IconSend,
  IconWifi,
} from "@tabler/icons-react";
import type { ReactNode } from "react";
import { EddyFace } from "@/components/eddy-face";
import { Film, type Shot } from "@/components/film";

const PROMPT = "Check that a guest can place an order";
const TYPING = 45; // ms a letter
const STEP = 480; // ms a test step
const STEPS = [
  ["Navigate", 412],
  ["Click", 96],
  ["Fill", 41],
  ["Fill", 38],
  ["Click", 184],
  ["Assert heading", 5003],
] as const;

const SHOTS = {
  open: { length: 1700, screen: "prompt", look: "window", pad: 44, max: 1, cursor: "preview", caption: "Flowt opens your app in a real browser" },
  type: { length: 2700, screen: "prompt", look: "input", pad: 40, max: 2.4, cursor: "input", caption: "Say what to check, in plain English" },
  send: { length: 900, screen: "prompt", look: "input", pad: 40, max: 2.4, cursor: "send", click: true, caption: "Say what to check, in plain English" },
  think: { length: 2100, screen: "prompt", look: "chat", pad: 20, max: 1.9, cursor: "send", caption: "Eddy writes the test" },
  ready: { length: 2600, screen: "prompt", look: "card", pad: 60, max: 2.2, cursor: "run", click: true, caption: "Eddy writes the test" },
  run: { length: 3500, screen: "report", look: "steps", pad: 24, max: 1.8, cursor: "steps", caption: "Every step runs for real" },
  failed: { length: 1700, screen: "report", look: "window", pad: 44, max: 1, cursor: "analysis", caption: "This one broke" },
  why: { length: 3400, screen: "report", look: "analysis", pad: 34, max: 2.1, cursor: "analysis", caption: "Flowt says why" },
  proof: { length: 2700, screen: "report", look: "error", pad: 90, max: 2.6, cursor: "error", caption: "And shows the page as it was" },
  repair: { length: 2000, screen: "repair", look: "window", pad: 44, max: 1, cursor: "locators", caption: "Another day, a button gets renamed" },
  compare: { length: 3000, screen: "repair", look: "fixed", pad: 30, max: 1.9, cursor: "after", caption: "Flowt finds the same button again" },
  approve: { length: 1900, screen: "repair", look: "approve", pad: 180, max: 2, cursor: "approve", click: true, caption: "Nothing changes until you approve" },
  done: { length: 2400, screen: "repair", look: "approved", pad: 90, max: 2, cursor: "actions", caption: "Nothing changes until you approve" },
} satisfies Record<string, Shot & { screen: string }>;

type Name = keyof typeof SHOTS;
const names = Object.keys(SHOTS) as Name[];

const tones = {
  passed: "bg-emerald-100 text-emerald-800",
  failed: "bg-red-100 text-red-700",
  running: "bg-slate-100 text-slate-600",
};

function Status({ is }: { is: keyof typeof tones }) {
  return (
    <span className={`flex h-6 items-center gap-1 rounded-md px-2 text-xs font-medium capitalize ${tones[is]}`}>
      {is === "running" && <IconLoader2 size={12} className="animate-spin" />}
      {is}
    </span>
  );
}

function Bubble({ user, children }: { user?: boolean; children: ReactNode }) {
  return (
    <p className={`film-in w-fit max-w-[90%] rounded-2xl p-3 ${user ? "self-end bg-neutral-900 text-white" : "bg-neutral-100"}`}>
      {children}
    </p>
  );
}

const shot = (name: string) => `/work/flowt/${name}.webp`;

function Picture({ name, className = "" }: { name: string; className?: string }) {
  // Plain images: the camera enlarges them, so they must arrive at full size.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={shot(name)} alt="" width={1440} height={900} className={`block h-auto w-full rounded-lg border border-neutral-200 ${className}`} />;
}

function Prompt({ at, into }: { at: number; into: number }) {
  const is = (name: Name) => at === names.indexOf(name);
  const past = (name: Name) => at > names.indexOf(name);
  const typed = is("type") ? PROMPT.slice(0, Math.max(0, Math.floor((into - 500) / TYPING))) : is("send") ? PROMPT : "";
  return (
    <div className="grid h-full grid-cols-[2fr_3fr] gap-3">
      <div className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white">
        <div className="flex h-[42px] items-center gap-2 border-b border-neutral-200 bg-neutral-100 px-4 font-medium">
          <EddyFace className="size-7" />
          Prompt
        </div>
        <div data-film="chat" className="flex flex-1 flex-col gap-3 p-4">
          <Bubble user>click on Add to bag</Bubble>
          <Bubble>Clicked “Add to bag”.</Bubble>
          {past("send") && <Bubble user>{PROMPT}</Bubble>}
          {is("think") && into > 350 && (
            <div className="film-in flex items-center gap-2 text-neutral-500">
              <EddyFace thinking className="size-9" />
              <span className="rounded-2xl bg-neutral-100 p-3">Eddy is thinking…</span>
            </div>
          )}
          {past("think") && (
            <>
              <Bubble>I’ve generated 1 test case based on your prompt.</Bubble>
              <div data-film="card" className="film-in rounded-lg border border-[#93c5fd] bg-[#eff6ff] p-3">
                <div className="flex items-center gap-2">
                  <span className="flex-1 font-semibold">Guest checkout</span>
                  <span data-film="run" className="rounded-md bg-green-700 p-2 text-white">
                    <IconPlayerPlayFilled size={12} />
                  </span>
                  <IconCircleCheck size={17} className="text-[#3b82f6]" />
                </div>
                <p className="mt-1 text-xs text-neutral-500">
                  Add a bag of coffee, fill in the address, place the order and check for “Order confirmed”.
                </p>
              </div>
            </>
          )}
        </div>
        <div className="border-t border-neutral-200 p-3">
          <div data-film="input" className="flex h-[42px] items-center rounded-xl border border-neutral-300 pl-4 pr-1.5">
            <span className={`flex-1 ${typed ? "" : "text-neutral-500"}`}>
              {typed || (is("type") && into > 400 ? "" : "Describe the flow you want to test...")}
              {(is("type") && into > 400) || is("send") ? <span className="film-caret" /> : null}
            </span>
            <span data-film="send" className="rounded-lg bg-neutral-900 p-1.5 text-white">
              <IconSend size={16} />
            </span>
          </div>
        </div>
      </div>

      <div className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-neutral-200">
        <div className="flex h-[38px] items-center justify-between border-b border-neutral-200 bg-neutral-100 px-3 text-xs text-neutral-500">
          localhost:5173/products/harbor-blend
          <span className="flex items-center gap-1.5 text-emerald-700">
            {is("think") ? <IconLoader2 size={13} className="animate-spin" /> : <IconWifi size={13} />}
            Connected
          </span>
        </div>
        <div className="grid flex-1 place-items-center bg-neutral-100 p-2">
          <div data-film="preview" className="w-full">
            <Picture name="bag" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Report({ done }: { done: number }) {
  const finished = done >= STEPS.length;
  const state = finished ? "failed" : "running";
  return (
    <div className="flex h-full gap-5 overflow-hidden rounded-xl border border-neutral-200 p-4">
      <div className="w-[516px]">
        <p className="flex items-center gap-3">
          <strong className="text-lg font-semibold">Run report</strong>
          <Status is={state} />
          <span className="text-neutral-500">1 {state}</span>
        </p>
        <div data-film="steps" className="mt-3 rounded-xl border border-neutral-200 p-4">
          <p className="flex items-center gap-3">
            <Status is={state} />
            <strong className="text-base font-semibold">Guest checkout</strong>
            {finished && <span className="ml-auto">5774 ms</span>}
          </p>
          <p className="mt-2 text-xs text-neutral-500">http://localhost:5173/ · HTTP 200</p>
          {finished && (
            <>
              <p className="mt-3 rounded-lg bg-neutral-100 p-3">Expected visible heading “Order confirmed”.</p>
              <div data-film="analysis" className="film-in mt-3 space-y-2 rounded-xl border border-sky-200 bg-sky-50 p-4 leading-5">
                <p className="flex justify-between">
                  <strong className="font-semibold">Failure analysis · Expectation mismatch</strong>
                  <span className="text-xs text-neutral-500">Local analysis</span>
                </p>
                <p className="text-xs text-neutral-500">Step 6 · assert heading · HTTP 200 · 2 accessible headings</p>
                <p>The page contains headings, but none matched the exact expected accessible name.</p>
                <p>
                  <strong className="font-semibold">Suggested fix</strong> · Compare the heading copy, language and
                  accessible label against the approved build.
                </p>
              </div>
            </>
          )}
          <ol className="mt-3">
            {STEPS.slice(0, done + 1).map(([action, ms], i) => (
              <li key={i} className="flex h-[45px] items-center gap-3 border-t border-neutral-200">
                <span className="text-neutral-500">{i + 1}</span>
                <span className="flex-1">{action}</span>
                <span className="text-neutral-500">{i < done ? ms : 0} ms</span>
                <Status is={i >= done ? "running" : i === STEPS.length - 1 ? "failed" : "passed"} />
              </li>
            ))}
          </ol>
        </div>
      </div>
      {finished && (
        <div className="film-in relative flex-1 self-start">
          <Picture name="failed" />
          {/* Where the shop's error message sits in the screenshot. */}
          <span data-film="error" className="absolute left-[7%] top-[30%] h-[8%] w-[42%]" />
          <p className="mt-2 text-xs">Failure screenshot ↗</p>
        </div>
      )}
    </div>
  );
}

function Repair({ approved }: { approved: boolean }) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-neutral-200 p-4">
      <p>
        <strong className="text-base font-semibold">Locator repair</strong>
        <span className="ml-2 text-neutral-500">Saved step 5 · click · Offline Chromium</span>
        <span className="float-right rounded-md bg-neutral-100 px-2 py-1 text-xs">1 assertion unchanged</span>
      </p>
      <p className="mt-2">The original failure repeated. The proposed locator passed every step in a fresh offline session.</p>
      <div className="mt-3 grid grid-cols-2 gap-4" data-film="locators">
        {(
          [
            ["Before", "failed", "2140 ms", "#place-order", "checkout"],
            ["After", "passed", "731 ms", '[data-testid="place-order"]', "done"],
          ] as const
        ).map(([label, status, ms, locator, picture]) => (
          <div key={label} data-film={label === "After" ? "fixed" : undefined}>
            <p className="flex items-center gap-2">
              <strong className="font-semibold">{label}</strong>
              <Status is={status} />
              <span className="ml-auto">{ms}</span>
            </p>
            <p data-film={label === "After" ? "after" : undefined} className="my-2 rounded-lg bg-neutral-100 px-3 py-2 font-mono text-[13px]">
              {locator}
            </p>
            <div className="h-[290px] overflow-hidden rounded-lg border border-neutral-200">
              <Picture name={picture} className="!border-0" />
            </div>
          </div>
        ))}
      </div>
      <div data-film="actions" className="mt-auto flex h-10 items-center gap-2">
        {approved ? (
          <p data-film="approved" className="film-in flex items-center gap-3 font-medium">
            <EddyFace className="size-9" />
            <Status is="passed" />
            Approved. The saved test now uses the new locator.
          </p>
        ) : (
          <>
            <span data-film="approve" className="rounded-lg bg-neutral-900 px-3 py-2 font-medium text-white">Approve locator change</span>
            <span className="rounded-lg border border-neutral-200 px-3 py-2 font-medium">Reject</span>
            <span className="ml-1 text-xs text-neutral-500">Approval changes only this locator in the saved test.</span>
          </>
        )}
      </div>
    </div>
  );
}

export function FlowtFilm() {
  return (
    <Film
      shots={SHOTS}
      still="failed"
      scene={`url(${shot("meadow")})`}
      label="Flowt in use: a sentence becomes a browser test, the test runs step by step, the failed step is explained with a screenshot, and a renamed button is repaired after approval."
    >
      {(name, into) => {
        const { screen } = SHOTS[name];
        const done = name === "run" ? Math.min(Math.floor(into / STEP), STEPS.length - 1) : STEPS.length;
        return (
        <div data-film="window" className="flex h-[640px] flex-col gap-3 rounded-2xl bg-white p-4 text-sm text-neutral-900 shadow-2xl">
          <div className="flex h-10 shrink-0 items-center gap-3">
            <span className="text-lg font-semibold">Tidewater</span>
            <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs text-neutral-500">http://localhost:5173</span>
            <span className="ml-auto flex rounded-lg bg-neutral-100 p-1 font-medium text-neutral-500">
              {(
                [
                  ["UI Testing", IconMessage, screen === "prompt"],
                  ["Runs", IconActivity, screen !== "prompt"],
                ] as const
              ).map(([label, Icon, active]) => (
                <span key={label} className={`flex items-center gap-2 rounded-md px-3 py-1.5 ${active ? "bg-white text-neutral-900 shadow-sm" : ""}`}>
                  <Icon size={16} />
                  {label}
                </span>
              ))}
            </span>
          </div>
          <div key={screen} className="film-in min-h-0 flex-1">
            {screen === "prompt" && <Prompt at={names.indexOf(name)} into={into} />}
            {screen === "report" && <Report done={done} />}
            {screen === "repair" && <Repair approved={name === "done"} />}
          </div>
        </div>
        );
      }}
    </Film>
  );
}
