"use client";

import {
  IconArrowUpRight,
  IconBox,
  IconChartBar,
  IconCheck,
  IconCoin,
  IconCopy,
  IconPencil,
} from "@tabler/icons-react";
import { Outfit } from "next/font/google";
import type { ReactNode } from "react";
import { Film, type Shot } from "@/components/film";

const outfit = Outfit({ subsets: ["latin"], weight: "900" });

const LINK = "https://s.shopee.com.my/example";
const PRODUCT = "Rak kasut lipat";
const NOTE =
  "rumah sewa aku 5 orang, kasut depan pintu mcm kedai bundle. tiap kali balik mesti tersadung, last week housemate aku jatuh tergolek kat depan pintu masa bawak nasi kandar, habis kuah. aku dah pernah beli rak besi murah tapi senget dalam sebulan…";
const LETTER = 14; // ms a letter
const POSTS = [
  ["The hook", "rumah sewa aku 5 orang. kasut depan pintu mcm kedai bundle, tiap kali balik mesti ada je yang aku tersadung.\n\nlast week housemate aku tergolek depan pintu masa bawak nasi kandar."],
  ["It gets worse", "habis kuah. yang ni bukan jenis boleh tambah balik dari plastik tepi. kalau kuah tu banjir, lantai depan pintu dah kira banjir campur."],
  ["What turned up", "lepas kejadian tu aku teringat yang besi murah aku pernah beli dulu. dalam sebulan dah senget. kali ni aku ambik benda ni pulak."],
  ["What it’s like", "yang ni plastik PP. buka je dah boleh guna, tak payah skru. elok la, aku nak alih kasut dari pintu je, bukan nak buat kerja kemahiran hidup."],
  ["The link", `sekarang ada tempat nak letak semua kasut tu. tinggal nak pastikan lima-lima orang faham lantai depan pintu tu bukan cawangan bundle.\n\n#ad ${LINK}`],
];

const SHOTS = {
  open: { length: 1700, screen: "write", look: "window", pad: 44, max: 1, cursor: "link", caption: "It starts with an affiliate link" },
  link: { length: 1700, screen: "write", look: "product", pad: 36, max: 2.1, cursor: "link", click: true, caption: "It starts with an affiliate link" },
  tell: { length: 4600, screen: "write", look: "story", pad: 34, max: 2.1, cursor: "story", caption: "Say what really happened, in your own words" },
  send: { length: 900, screen: "write", look: "story", pad: 34, max: 2.1, cursor: "send", click: true, caption: "Say what really happened, in your own words" },
  writing: { length: 2600, screen: "write", look: "output", pad: 24, max: 1.8, cursor: "send", caption: "Softsell plans five posts, each with a job" },
  finished: { length: 1500, screen: "first", look: "window", pad: 44, max: 1, cursor: "post1", caption: "About ten seconds later, it’s a thread" },
  hook: { length: 3000, screen: "first", look: "post1", pad: 30, max: 2.1, cursor: "post1", caption: "The first post makes people curious" },
  unnamed: { length: 3000, screen: "first", look: "post3", pad: 40, max: 2.1, cursor: "post3", caption: "The product turns up third, never by name" },
  last: { length: 2800, screen: "last", look: "post5", pad: 40, max: 2.1, cursor: "post5", caption: "The link waits in the last post, after #ad" },
  copy: { length: 1100, screen: "last", look: "post5", pad: 40, max: 2.1, cursor: "copy5", click: true, caption: "Copy it, and paste it into Threads" },
  copied: { length: 2200, screen: "last", look: "window", pad: 44, max: 1, cursor: "copy5", caption: "Copy it, and paste it into Threads" },
} satisfies Record<string, Shot & { screen: "write" | "first" | "last" }>;

type Name = keyof typeof SHOTS;
const names = Object.keys(SHOTS) as Name[];

const menu = [
  ["New story", IconPencil],
  ["Products", IconBox],
  ["Usage", IconChartBar],
  ["Tokens", IconCoin],
] as const;

function Field({ label, film, children }: { label: string; film: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-1.5 font-medium">{label}</p>
      <p data-film={film} className="h-[42px] truncate rounded-lg border border-[#cfcbcf] px-3 leading-10">{children}</p>
    </div>
  );
}

function Write({ name, into }: { name: Name; into: number }) {
  const at = names.indexOf(name);
  const linked = at > names.indexOf("link") || (name === "link" && into > 1350);
  const told = name === "tell" ? NOTE.slice(0, Math.max(0, Math.floor((into - 700) / LETTER))) : at > names.indexOf("tell") ? NOTE : "";
  const writing = name === "writing";
  return (
    <>
      <h3 className={`${outfit.className} text-[26px] leading-9 tracking-[-0.03em]`}>New story</h3>
      <p className="text-[#646064]">Say what happened. The product goes unnamed and the link goes last.</p>
      <div className="mt-5 grid grid-cols-2 gap-5">
        <div className="space-y-5 self-start rounded-[14px] border border-[#e8e6e8] p-6">
          <div data-film="product" className="grid grid-cols-2 gap-4">
            <Field label="Affiliate link" film="link">{linked && LINK}</Field>
            <Field label="Product name" film="name">{linked && PRODUCT}</Field>
          </div>
          <div data-film="story" className="space-y-5">
            <div>
              <p className="mb-1.5 font-medium">What happened?</p>
              <p className="h-[172px] rounded-lg border border-[#cfcbcf] px-3 py-2 text-[15px] leading-6">
                {told}
                {name === "tell" && <span className="film-caret" />}
              </p>
            </div>
            <p data-film="send" className={`rounded-lg bg-[#ff471b] py-3 text-center font-medium transition-opacity ${writing ? "opacity-50" : ""}`}>
              Write my story
            </p>
          </div>
        </div>
        <div data-film="output" className="self-start rounded-[14px] border border-[#e8e6e8] p-6">
          <p className="font-semibold">{writing ? "Writing your story" : "Your thread"}</p>
          <p className="text-[#646064]">
            {writing ? `${Math.floor(into / 260) + 1} seconds so far. You can visit other pages while it writes.` : "Five posts land here, ready to edit and copy."}
          </p>
          <ol className="mt-5">
            {POSTS.map(([job], i) => (
              <li key={job} className="relative pb-6 pl-8 last:pb-0">
                {i < 4 && <span className="absolute bottom-0 left-1.5 top-5 w-px bg-[#d6d2d6]" />}
                <span className={`absolute left-0 top-1 size-[13px] rounded-full ${i < 4 ? "border-[1.5px] border-[#b4afb4]" : "bg-[#ff471b] ring-4 ring-[#fff0ec]"}`} />
                <p className="font-medium">{job}</p>
                {[100, 68].map((width) => (
                  <span key={width} style={{ width: `${width}%` }} className={`mt-2 block h-2 rounded-full ${writing ? "animate-pulse bg-[#ffb7a5]" : "bg-[#f0eef0]"}`} />
                ))}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}

function Thread({ from, copied }: { from: number; copied: number }) {
  return (
    <>
      <p className="text-[#646064]">Products</p>
      <div className="flex items-center justify-between">
        <h3 className={`${outfit.className} text-[26px] leading-9 tracking-[-0.03em]`}>{PRODUCT}</h3>
        <span className="flex items-center gap-1.5 rounded-lg border border-[#dad7da] px-3 py-2 font-medium">
          Open listing <IconArrowUpRight size={15} />
        </span>
      </div>
      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_230px] items-start gap-5">
        <div className="rounded-[14px] border border-[#e8e6e8]">
          <p className="flex justify-between border-b border-[#e8e6e8] px-6 py-3">
            <strong className="font-semibold">Thread</strong>
            <span className="text-[#646064]">{copied} of 5 copied</span>
          </p>
          <div className="px-6 pt-5">
            {POSTS.slice(from, from + 3).map(([, text], n) => {
              const i = from + n;
              const done = i < copied;
              return (
                <div key={i} data-film={`post${i + 1}`} className="grid grid-cols-[34px_minmax(0,1fr)] gap-3 pb-5">
                  <span className="grid size-[34px] place-items-center rounded-full bg-[#fff0ec] font-semibold">A</span>
                  <div>
                    <p className="flex justify-between">
                      <strong className="font-semibold">Aina</strong>
                      <span className="text-[13px] text-[#646064]">{text.length} / 500</span>
                    </p>
                    <p className="mt-0.5 whitespace-pre-line text-[15px] leading-[22px]">{text}</p>
                    <span
                      data-film={`copy${i + 1}`}
                      className={`mt-2.5 flex w-fit items-center gap-1.5 rounded-lg border px-3 py-1.5 font-medium ${i === copied ? "border-[#ff471b] bg-[#ff471b]" : "border-[#dad7da]"}`}
                    >
                      {done ? <IconCheck size={15} /> : <IconCopy size={15} />}
                      {done ? "Copied" : "Copy"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <dl className="space-y-3 rounded-[14px] border border-[#e8e6e8] p-5">
          {[
            ["Shop", "s.shopee.com.my"],
            ["Written", "25 Dec 2026"],
            ["Tokens", "2"],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between">
              <dt className="text-[#646064]">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}

export function SoftsellFilm() {
  return (
    <Film
      shots={SHOTS}
      still="finished"
      scene="url(/work/softsell/rover.webp)"
      label="Softsell in use: an affiliate link and a short note in Malay become a thread of five posts. The product is never named, and the link comes last."
    >
      {(name, into) => {
        const { screen } = SHOTS[name];
        return (
          <div data-film="window" className="grid h-[640px] grid-cols-[210px_minmax(0,1fr)] overflow-hidden rounded-2xl bg-white text-sm text-[#100e10] shadow-2xl">
            <div className="border-r border-[#e8e6e8] bg-[#f8f7f8] p-4">
              <p className={`${outfit.className} flex items-center gap-1 text-2xl tracking-[-0.05em]`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/work/softsell/mascot.svg" alt="" className="size-9" />
                softsell
              </p>
              <ul className="mt-6 space-y-0.5 font-medium">
                {menu.map(([label, Icon], i) => {
                  const active = i === (screen === "write" ? 0 : 1);
                  return (
                    <li key={label} className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 ${active ? "bg-[#fff0ec]" : ""}`}>
                      <Icon size={18} className={active ? "text-[#ff471b]" : ""} />
                      {label}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div key={screen} className="film-in overflow-hidden px-8 py-6">
              {screen === "write" ? (
                <Write name={name} into={into} />
              ) : screen === "first" ? (
                <Thread from={0} copied={0} />
              ) : (
                <Thread from={2} copied={name === "copied" ? 5 : 4} />
              )}
            </div>
          </div>
        );
      }}
    </Film>
  );
}
