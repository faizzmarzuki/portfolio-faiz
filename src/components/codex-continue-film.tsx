"use client";

import { IconArrowUp, IconBattery3, IconBrandApple, IconCheck, IconCircleXFilled, IconSelector, IconWifi } from "@tabler/icons-react";
import type { ReactNode } from "react";
import { Dash } from "@/components/dash";
import { Film, type Shot } from "@/components/film";

const CHAT = "Add CSV export to invoices";
const PROMPT = "Now update the README";
const LETTER = 55; // ms a letter

const SHOTS = {
  stopped: { length: 2400, look: "desktop", pad: 30, max: 1, cursor: "limit", caption: "Late at night, Codex is mid-job" },
  limit: { length: 2400, look: "limit", pad: 60, max: 1.9, cursor: "limit", caption: "Then it hits the usage limit and stops" },
  icon: { length: 1700, look: "menubar", pad: 30, max: 2.6, cursor: "dash", click: true, caption: "Dash is waiting in the menu bar" },
  panel: { length: 2900, look: "panel", pad: 24, max: 1.7, cursor: "limits", caption: "See what’s used, and when it comes back" },
  type: { length: 2700, look: "panel", pad: 24, max: 1.7, cursor: "prompt", caption: "Leave the next job in the queue" },
  queue: { length: 900, look: "panel", pad: 24, max: 1.7, cursor: "queue", click: true, caption: "Leave the next job in the queue" },
  queued: { length: 1900, look: "panel", pad: 24, max: 1.7, cursor: "queue", caption: "Leave the next job in the queue" },
  night: { length: 3600, look: "menubar", pad: 30, max: 2.6, cursor: "away", caption: "Go to bed. It checks every two minutes" },
  run: { length: 2600, look: "dash", pad: 30, max: 9, cursor: "away", caption: "The limit resets, and Dash runs" },
  resume: { length: 3200, look: "reply", pad: 40, max: 1.7, cursor: "away", caption: "Codex picks up where it stopped" },
  next: { length: 3200, look: "reply", pad: 40, max: 1.7, cursor: "away", caption: "Then it starts the job you queued" },
  morning: { length: 3000, look: "desktop", pad: 30, max: 1, cursor: "away", caption: "In the morning, both are done" },
} satisfies Record<string, Shot>;

type Name = keyof typeof SHOTS;
const names = Object.keys(SHOTS) as Name[];

/** Minutes after midnight, as a menu bar clock. */
const clock = (minutes: number) => `${`${Math.floor(minutes / 60) % 24}`.padStart(2, "0")}:${`${Math.floor(minutes % 60)}`.padStart(2, "0")}`;

const Mine = ({ children }: { children: ReactNode }) => (
  <p className="film-in ml-auto w-fit rounded-2xl bg-[#ededed] px-3.5 py-2">{children}</p>
);
const Done = ({ children }: { children: ReactNode }) => (
  <p className="film-in flex items-center gap-2 text-[#5d5d5d]">
    <IconCheck size={16} className="text-[#0e9f4f]" />
    {children}
  </p>
);

function Codex({ at, into }: { at: number; into: number }) {
  const resumed = at >= names.indexOf("resume");
  const next = at >= names.indexOf("next");
  const later = (name: Name, ms: number) => at > names.indexOf(name) || (at === names.indexOf(name) && into > ms);
  return (
    <div className="absolute left-10 top-[58px] flex h-[556px] w-[690px] flex-col overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black/10">
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-black/5 px-4">
        {["#ff5f57", "#febc2e", "#28c840"].map((color) => (
          <span key={color} className="size-3 rounded-full" style={{ background: color }} />
        ))}
        <span className="ml-3 font-medium">{CHAT}</span>
      </div>
      <div className="flex-1 space-y-3 px-7 pt-5">
        <Mine>Add CSV export to the invoices page, with tests.</Mine>
        <p>I’ll add the button first, then the export, then the tests.</p>
        <Done>Added the Export button</Done>
        <Done>Wrote the CSV export</Done>
        <p data-film="limit" className={`rounded-xl border border-[#f0c9a8] bg-[#fff6ee] px-4 py-3 transition-opacity duration-500 ${at ? "" : "opacity-0"}`}>
          <strong className="block font-semibold">You’ve hit your usage limit</strong>
          Try again at 02:40.
        </p>
        {/* Holds its place from the start, so the camera has something to aim at. */}
        <div data-film="reply" className="h-[190px] space-y-3">
          {resumed && <Mine>continue</Mine>}
          {later("resume", 900) && <Done>Wrote the tests</Done>}
          {later("resume", 1900) && <Done>All tests pass</Done>}
          {next && <Mine>{PROMPT}</Mine>}
          {later("next", 1500) && <Done>Added CSV export to the README</Done>}
        </div>
      </div>
      <p className="mx-7 mb-4 flex items-center justify-between rounded-2xl border border-black/10 py-2 pl-4 pr-2 text-[#8f8f8f]">
        Ask for changes
        <span className="grid size-7 place-items-center rounded-full bg-[#0d0d0d] text-white">
          <IconArrowUp size={16} />
        </span>
      </p>
    </div>
  );
}

function Panel({ name, into }: { name: Name; into: number }) {
  const typed = name === "type" ? PROMPT.slice(0, Math.max(0, Math.floor((into - 900) / LETTER))) : name === "queue" ? PROMPT : "";
  const queued = name === "queued";
  return (
    <div data-film="panel" className="film-in absolute right-[52px] top-[38px] w-[320px] space-y-3 rounded-xl bg-[#f3f3f3] p-4 text-[13px] leading-[17px] shadow-2xl ring-1 ring-black/15">
      <p className="flex items-center justify-between font-semibold">
        Auto-continue Codex
        <span className="flex h-[22px] w-[38px] justify-end rounded-full bg-[#0a7aff] p-0.5">
          <span className="size-[18px] rounded-full bg-white" />
        </span>
      </p>
      <p data-film="limits" className="tabular-nums">
        5-hour: 100% used, resets Wed 30 Dec 02:40
        <br />
        weekly: 61% used, resets Sun 03 Jan 09:00
      </p>
      <p className="text-xs text-[#7a7a7a]">Tue 23:14:06 Watching for chats that stop on a limit.</p>
      <hr className="border-black/10" />
      <p className="font-semibold">Queue a prompt</p>
      <p className="flex items-center gap-2">
        Chat
        <span className="flex flex-1 items-center justify-between rounded-md bg-white px-2 py-1 shadow-sm ring-1 ring-black/10">
          {CHAT}
          <IconSelector size={14} />
        </span>
      </p>
      <p data-film="prompt" className="h-[46px] rounded-md bg-white px-2 py-1.5 ring-1 ring-black/15">
        {typed || <span className="text-[#a5a5a5]">What should Codex do next?</span>}
        {name === "type" && <span className="film-caret" />}
      </p>
      <div className="flex items-center justify-between gap-3">
        <span className="text-[11px] leading-[14px] text-[#7a7a7a]">Sent within 2 minutes when the chat is free and your limit allows.</span>
        <span data-film="queue" className={`rounded-md bg-white px-3 py-1 shadow-sm ring-1 ring-black/10 ${typed ? "" : "text-[#a5a5a5]"}`}>
          Queue
        </span>
      </div>
      {/* Always takes its space, so the panel and the camera stay still. */}
      <div className="h-[34px]">
        {queued && (
          <p className="film-in flex items-center justify-between">
            <span>
              {PROMPT}
              <span className="block text-[11px] text-[#7a7a7a]">{CHAT}</span>
            </span>
            <IconCircleXFilled size={16} className="text-[#7a7a7a]" />
          </p>
        )}
      </div>
    </div>
  );
}

export function CodexContinueFilm() {
  return (
    <Film
      shots={SHOTS}
      still="queued"
      scene="linear-gradient(135deg, #3fe08a, #14a757)"
      label="Codex Continue in use: a Codex chat stops on its usage limit at night, the next prompt is queued from the menu bar, and when the limit resets the chat continues and then runs the queued prompt."
    >
      {(name, into) => {
        const at = names.indexOf(name);
        const night = name === "night";
        const dark = at >= names.indexOf("night") && name !== "morning";
        const open = at >= names.indexOf("panel") && at <= names.indexOf("queued");
        const minutes = night
          ? 1394 + Math.min(1, into / 3200) * 207
          : { run: 1601, resume: 1604, next: 1612, morning: 1890 }[name as string] ?? 1394;
        return (
          <div
            data-film="desktop"
            className="relative h-[640px] overflow-hidden rounded-2xl text-sm text-[#0d0d0d] shadow-2xl"
            style={{ background: "radial-gradient(circle at 75% 15%, #1d6b45, #0a2a1b 70%)" }}
          >
            <Codex at={at} into={into} />
            {open && <Panel name={name} into={into} />}
            <span className={`absolute inset-0 bg-black transition-opacity duration-1000 ${dark ? (at >= names.indexOf("resume") ? "opacity-15" : "opacity-60") : "opacity-0"}`} />
            <div className="absolute inset-x-0 top-0 flex h-[30px] items-center gap-5 bg-[#0b1f15] px-4 text-[13px] text-white">
              <IconBrandApple size={16} fill="currentColor" />
              <strong className="font-semibold">Codex</strong>
              {["File", "Edit", "View"].map((menu) => (
                <span key={menu}>{menu}</span>
              ))}
              <div data-film="menubar" className="ml-auto flex h-full items-center gap-4 tabular-nums">
                <span data-film="dash" className={`rounded px-1.5 py-0.5 ${open ? "bg-white/25" : ""}`}>
                  <Dash mood={name === "run" ? "running" : "waiting"} className="size-[19px]" />
                </span>
                <IconWifi size={17} />
                <IconBattery3 size={20} />
                <span className="w-[72px] text-right">
                  {minutes < 1440 ? "Tue" : "Wed"} {clock(minutes)}
                </span>
              </div>
            </div>
            <span data-film="away" className="absolute bottom-8 right-28 size-4" />
          </div>
        );
      }}
    </Film>
  );
}
