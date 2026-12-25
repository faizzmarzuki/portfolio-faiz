"use client";

import { IconArrowRight, IconBuildingStore, IconHome, IconMapPin, IconMoped, IconPlayerPause, IconPlus, IconReceipt, IconUser } from "@tabler/icons-react";
import type { ReactNode } from "react";
import { Film, type Shot } from "@/components/film";

const CODE = "4821";
const SHOTS = {
  open: { length: 2000, look: "window", pad: 30, max: 1, cursor: "burger", caption: "One order, three apps" },
  add: { length: 1700, look: "menu", pad: 24, max: 2, cursor: "burger", click: true, caption: "The customer picks a burger" },
  bag: { length: 3000, look: "bag", pad: 16, max: 1.9, cursor: "place", click: true, caption: "The full price shows before they order" },
  ring: { length: 3000, look: "ticket", pad: 20, max: 2, cursor: "accept", click: true, caption: "The shop’s phone rings until someone answers" },
  cook: { length: 2300, look: "status", pad: 34, max: 2, cursor: "status", caption: "The customer sees when it’s coming" },
  offer: { length: 2400, look: "offer", pad: 20, max: 2, cursor: "slide", click: true, caption: "The rider sees the pay before saying yes" },
  slide: { length: 900, look: "offer", pad: 20, max: 2, cursor: "slideEnd", caption: "The rider sees the pay before saying yes" },
  code: { length: 3000, look: "handover", pad: 10, max: 1.5, cursor: "collect", click: true, caption: "A code makes sure it’s the right rider" },
  ride: { length: 4200, look: "window", pad: 30, max: 1, cursor: "status", caption: "Then everyone can follow the food" },
  done: { length: 3000, look: "window", pad: 30, max: 1, cursor: "status", caption: "Delivered" },
} satisfies Record<string, Shot>;

type Name = keyof typeof SHOTS;
const names = Object.keys(SHOTS) as Name[];

/* eslint-disable @next/next/no-img-element -- the camera enlarges these, so they must arrive at full size. */
const file = (name: string) => `/work/foodify/${name}`;
const muted = "text-[#6b6862]";
const mango = "rounded-2xl bg-[#ffb81c] font-semibold";

function Phone({ film, app, children }: { film: string; app: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-center text-[15px] font-semibold text-[#523700]">{app}</p>
      <div data-film={film} className="relative h-[600px] w-[290px] overflow-hidden rounded-[38px] border-[7px] border-[#1a1917] bg-white shadow-2xl">
        {children}
      </div>
    </div>
  );
}

function Tabs({ items }: { items: (readonly [string, typeof IconHome])[] }) {
  return (
    <div className={`absolute inset-x-0 bottom-0 flex justify-around border-t border-[#e6e4e0] bg-white pb-4 pt-2 text-[11px] ${muted}`}>
      {items.map(([label, Icon], i) => (
        <span key={label} className={`grid justify-items-center gap-0.5 ${i ? "" : "font-semibold text-[#1a1917]"}`}><Icon size={20} />{label}</span>
      ))}
    </div>
  );
}

const from = { x: 62, y: 236 };
const to = { x: 236, y: 150 };
const bend = { x: 130, y: 120 };
/** A point on the curve between the shop and the door. */
const along = (t: number, axis: "x" | "y") => (1 - t) ** 2 * from[axis] + 2 * t * (1 - t) * bend[axis] + t * t * to[axis];

/** Foodify's own map style over Kuala Lumpur. `rider` is how far along the way, from 0 to 1. */
function LiveMap({ rider }: { rider?: number }) {
  const pin = (at: { x: number; y: number }, Icon: typeof IconHome) => (
    <span className="absolute -ml-4 -mt-4 grid size-8 place-items-center rounded-full border-2 border-white bg-[#1a1917] text-white shadow-md" style={{ left: at.x, top: at.y }}><Icon size={16} /></span>
  );
  return (
    <div className="absolute inset-x-0 top-0 h-[330px] overflow-hidden">
      <img src={file("map.webp")} alt="" className="w-full" />
      <svg viewBox="0 0 276 330" className="absolute inset-0 size-full" fill="none" stroke="#1a1917" strokeWidth="4" strokeLinecap="round" strokeDasharray="0.1 9">
        <path d={`M${from.x} ${from.y}Q${bend.x} ${bend.y} ${to.x} ${to.y}`} />
      </svg>
      {pin(from, IconBuildingStore)}
      {pin(to, IconHome)}
      {rider !== undefined && (
        <span className="absolute -ml-5 -mt-5 grid size-10 place-items-center rounded-full border-[3px] border-white bg-[#ffb81c] shadow-lg" style={{ left: along(rider, "x"), top: along(rider, "y") }}><IconMoped size={21} /></span>
      )}
      <span className="absolute right-1.5 top-7 rounded bg-white/80 px-1 text-[7px]">© OpenMapTiles © OpenStreetMap</span>
    </div>
  );
}

const Sheet = ({ film, children }: { film?: string; children: ReactNode }) => (
  <div data-film={film} className="absolute inset-x-0 bottom-0 h-[296px] rounded-t-3xl bg-white p-4 shadow-[0_-4px_20px_rgb(0_0_0/0.12)]">{children}</div>
);

const Item = ({ name, detail, photo }: { name: string; detail: string; photo: string }) => (
  <div className="flex items-center gap-3"><img src={file(`${photo}.webp`)} alt="" className="size-12 rounded-xl object-cover" /><p><strong className="block font-semibold">{name}</strong><span className={muted}>{detail}</span></p></div>
);

function Customer({ at, into }: { at: number; into: number }) {
  if (at < names.indexOf("bag"))
    return (
      <div className="film-in h-full">
        <img src={file("burger.webp")} alt="" className="h-[190px] w-full object-cover" />
        <div data-film="menu" className="relative -mt-6 rounded-t-3xl bg-white p-4">
          <p className="text-xl font-bold">Stack & Co.</p>
          <p className={muted}>★ 4.9 · 20–30 min · Bukit Bintang</p>
          <p className="mt-3 text-base font-bold">Menu</p>
          {[
            ["burger", "Double cheddar stack", "Seared beef, melted cheddar and pepper mayo.", "18.90"],
            ["fries", "Sea salt fries", "Crisp shoestring potatoes with garlic dip.", "6.50"],
          ].map(([id, name, detail, price]) => (
            <div key={id} className="flex gap-3 border-b border-[#e6e4e0] py-3 last:border-0">
              <p className="flex-1"><strong className="block font-semibold">{name}</strong><span className={`block text-[11px] leading-4 ${muted}`}>{detail}</span>RM {price}</p>
              <span className="relative"><img src={file(`${id}.webp`)} alt="" className="size-[76px] rounded-2xl object-cover" /><span data-film={id} className="absolute -bottom-1 -right-1 grid size-8 place-items-center rounded-full bg-white shadow-md"><IconPlus size={17} /></span></span>
            </div>
          ))}
        </div>
        <Tabs items={[["Explore", IconHome], ["Orders", IconReceipt], ["Profile", IconUser]]} />
      </div>
    );
  if (at === names.indexOf("bag"))
    return (
      <div className="film-in h-full p-4 pt-9">
        <p className="text-xl font-bold">Your bag</p>
        <div className="mt-3 grid grid-cols-2 overflow-hidden rounded-full border border-[#e6e4e0] text-center font-medium"><span className="bg-[#1a1917] py-1.5 text-white">Delivery</span><span className="py-1.5">Pickup</span></div>
        <p className="mt-4 text-base font-bold">Stack & Co.</p>
        <p className={`mb-3 ${muted}`}>Arrives in about 20–30 min</p>
        <div className="space-y-3"><Item photo="burger" name="1 × Double cheddar stack" detail="RM 18.90" /><Item photo="fries" name="1 × Sea salt fries" detail="RM 6.50" /></div>
        <div data-film="bag" className="absolute inset-x-0 bottom-0 bg-white p-4 pb-6">
          {[
            ["Food", "RM 25.40"],
            ["Delivery, 1.6 km", "RM 3.00"],
            ["Savings, FEAST5", "−RM 5.00"],
          ].map(([label, cost]) => <p key={label} className="flex justify-between py-1">{label}<span>{cost}</span></p>)}
          <p className="flex justify-between border-t border-[#e6e4e0] py-2 text-base font-bold">Cash at handoff<span>RM 23.40</span></p>
          <p data-film="place" className={`mt-2 flex justify-between px-4 py-3.5 ${mango}`}>Place order<span>RM 23.40</span></p>
        </div>
      </div>
    );
  const [title, detail, step] =
    at < names.indexOf("cook") ? ["Order sent", "Waiting for Stack & Co. to accept it.", 1]
    : at < names.indexOf("code") ? ["Cooking now", "Stack & Co. is making your food.", 2]
    : at === names.indexOf("code") ? ["Packed and ready", "Amir is collecting your food.", 3]
    : at === names.indexOf("ride") ? ["On the way", "Amir is bringing your food.", 4]
    : ["Enjoy your food", "Your order was delivered.", 5];
  if (step === 5)
    return (
      <div className="film-in h-full p-4 pt-12">
        <img src={file("order-delivered.svg")} alt="" className="mx-auto h-[190px]" />
        <div data-film="status"><p className="mt-5 text-2xl font-bold">{title}</p><p className={muted}>{detail}</p></div>
        <p className="mb-3 mt-5 border-t border-[#e6e4e0] pt-4 text-2xl tracking-[0.3em]">★★★★★</p>
        <Item photo="burger" name="Stack & Co." detail="2 items · RM 23.40" />
        <p className="mt-5 rounded-2xl bg-[#f5f4f2] py-3.5 text-center font-semibold">Order again</p>
      </div>
    );
  return (
    <div className="film-in h-full">
      <LiveMap rider={step === 4 ? Math.min(1, into / 3900) : step === 3 ? 0 : undefined} />
      <Sheet>
        <div key={title} data-film="status" className="film-in">
          <p className="font-semibold">{title}</p>
          <p className="text-[27px] font-bold leading-8">{step === 1 ? "Order sent" : "About 7:45 pm"}</p>
          <p className={`mt-1 ${muted}`}>{detail}</p>
          <div className="mt-3 grid grid-cols-5 gap-1">{[1, 2, 3, 4, 5].map((n) => <span key={n} className={`h-1 rounded-full ${n <= step ? "bg-[#1a1917]" : "bg-[#e6e4e0]"}`} />)}</div>
          <p className={`mt-1.5 text-[11px] ${muted}`}>Step {step} of 5</p>
        </div>
        <div className="mt-3 border-t border-[#e6e4e0] pt-3"><Item photo="burger" name="Stack & Co." detail="2 items · RM 23.40" /></div>
      </Sheet>
    </div>
  );
}

function Shop({ at, into }: { at: number; into: number }) {
  const stage = at < names.indexOf("ring") ? -1 : at === names.indexOf("ring") ? 0 : at < names.indexOf("code") ? 1 : at === names.indexOf("code") ? 2 : -1;
  return (
    <div className="h-full pt-9">
      <div className="flex items-center justify-between px-4">
        <p><strong className="block text-xl font-bold">Stack & Co.</strong><span className="font-medium text-[#1b7f47]">✓ Open for orders</span></p>
        <span className="flex items-center gap-1 rounded-xl bg-[#f5f4f2] px-3 py-2 font-semibold"><IconPlayerPause size={15} />Pause</span>
      </div>
      <div className="mt-3 grid grid-cols-3 border-b border-[#e6e4e0] text-center font-semibold">
        {["New", "Cooking", "Ready"].map((lane, i) => (
          <span key={lane} className={`border-b-2 py-2 ${i === Math.max(stage, 0) ? "border-[#1a1917]" : `border-transparent ${muted}`}`}>{lane}{i === stage ? " 1" : ""}</span>
        ))}
      </div>
      {stage < 0 ? (
        <div className="film-in p-6 text-center"><img src={file("shop-kitchen.svg")} alt="" className="mx-auto h-[150px]" /><p className="mt-3 text-base font-bold">Open and waiting</p><p className={muted}>New orders ring here.</p></div>
      ) : (
        <div key={stage} data-film="ticket" className={`film-in m-3 rounded-2xl border p-3.5 ${stage ? "border-[#e6e4e0]" : "border-[#ffb81c] ring-4 ring-[#ffb81c]/25"}`}>
          <p className="flex justify-between"><span><strong className="block text-base font-bold">#318b28b9</strong><span className={muted}>Delivery · Nadia</span></span>
            {stage === 0 && <span className="text-right"><span className={`block text-[11px] ${muted}`}>Waiting</span><strong className="text-base tabular-nums">0:0{Math.floor(into / 1000) + 3}</strong></span>}
            {stage === 1 && <span className="grid size-12 place-items-center rounded-full border-4 border-[#1a1917] text-center text-[11px] leading-3"><span><strong className="block text-sm">15</strong>min</span></span>}
          </p>
          <div className="my-3 space-y-1 border-t border-[#e6e4e0] pt-3 text-base font-bold leading-5"><p>1 × Double cheddar stack</p><p>1 × Sea salt fries</p></div>
          {stage === 0 && (
            <>
              <p className="font-semibold">Minutes until ready</p>
              <div className="mt-2 flex gap-1.5">{[10, 15, 20, 30, 45].map((n) => <span key={n} className={`rounded-full px-2.5 py-1.5 font-medium ${n === 15 ? "bg-[#1a1917] text-white" : "bg-[#f5f4f2]"}`}>{n}</span>)}</div>
              <p data-film="accept" className={`mt-4 py-3.5 text-center ${mango}`}>Accept</p>
            </>
          )}
          {stage === 1 && <p className={`py-3.5 text-center ${mango}`}>Packed and ready</p>}
          {stage === 2 && <p className="rounded-xl bg-[#ffb81c] py-3 text-center font-medium">Give this code to Amir<strong className="block pl-2 text-[34px] font-bold leading-10 tracking-[0.25em]">{CODE}</strong></p>}
        </div>
      )}
      <Tabs items={[["Orders", IconReceipt], ["Menu", IconHome], ["Shop", IconBuildingStore]]} />
    </div>
  );
}

function Slide({ label, done }: { label: string; done?: boolean }) {
  return (
    <div className="relative mt-3 h-14 overflow-hidden rounded-2xl bg-[#f5f4f2] pl-14 text-center font-semibold leading-[56px]">
      {label}
      <span className={`absolute inset-y-0 left-0 rounded-2xl bg-[#ffb81c] transition-[width] duration-700 ${done ? "w-full" : "w-14"}`} />
      <span data-film="slide" className="absolute inset-y-0 left-0 w-14" />
      <span data-film="slideEnd" className="absolute inset-y-0 right-0 w-14" />
      <IconArrowRight size={20} className={`absolute top-[18px] transition-[left] duration-700 ${done ? "left-[calc(100%-38px)]" : "left-[18px]"}`} />
    </div>
  );
}

function Rider({ at, into }: { at: number; into: number }) {
  if (at === names.indexOf("done"))
    return (
      <div className="film-in h-full p-4 pt-14">
        <span className="grid size-16 place-items-center rounded-full bg-[#1b7f47] text-3xl text-white">✓</span>
        <p className="mt-5 text-2xl font-bold">Delivered</p>
        <p className={muted}>Nice work. The customer can no longer see your location.</p>
        <p className={`mt-6 ${muted}`}>You earned</p>
        <p className="text-[34px] font-bold leading-10">RM 5.00</p>
        <p className="mt-4 flex justify-between border-t border-[#e6e4e0] pt-4">Cash you collected<strong>RM 23.40</strong></p>
        <p className={`absolute inset-x-4 bottom-7 py-3.5 text-center ${mango}`}>Find the next order</p>
      </div>
    );
  const offered = at === names.indexOf("offer") || at === names.indexOf("slide");
  const typed = CODE.slice(0, Math.max(0, Math.floor((into - 900) / 260)));
  return (
    <div className="h-full">
      <LiveMap rider={at < names.indexOf("offer") ? undefined : at === names.indexOf("ride") ? Math.min(1, into / 3900) : 0} />
      <Sheet film="offer">
        {offered ? (
          <div className="film-in">
            <p className="font-semibold">New order</p>
            <p className="text-[34px] font-bold leading-10">RM 5.00</p>
            <p className={`mb-3 ${muted}`}>You earn · 1.6 km to the customer</p>
            <Item photo="burger" name="Stack & Co." detail="Bukit Bintang · Still cooking" />
            <Slide label="Slide to accept" done={at === names.indexOf("slide")} />
          </div>
        ) : at === names.indexOf("code") ? (
          <div key="code" className="film-in">
            <p className="text-xl font-bold">Collect from Stack & Co.</p>
            <p className={muted}>Packed and ready. Ask the shop for the pickup code.</p>
            <p className="mt-4 h-14 rounded-xl border-2 border-[#1a1917] text-center text-2xl font-bold leading-[52px] tracking-[0.35em]">{typed}<span className="film-caret" /></p>
            <p data-film="collect" className={`mt-3 py-3.5 text-center ${mango} ${typed.length < 4 ? "opacity-40" : ""}`}>Collect order</p>
          </div>
        ) : at === names.indexOf("ride") ? (
          <div key="ride" className="film-in">
            <p className="text-xl font-bold">Deliver to Nadia</p>
            <p className={muted}>Unit 7, Test Street, KL</p>
            <p className="my-4 flex items-center justify-between border-y border-[#e6e4e0] py-3">Collect in cash<strong className="text-xl">RM 23.40</strong></p>
            <Slide label="Slide when delivered" done={into > 3800} />
          </div>
        ) : (
          <div key="wait" className="film-in">
            <p className="text-xl font-bold">Looking for orders</p>
            <p className={muted}>You can use other apps. We’ll alert you to new orders.</p>
            <p className="mt-5 flex items-center gap-3 border-t border-[#e6e4e0] pt-4 font-medium"><IconMapPin size={20} />Trips and pay</p>
            <p className="mt-6 rounded-2xl bg-[#f5f4f2] py-3.5 text-center font-semibold">Go offline</p>
          </div>
        )}
      </Sheet>
    </div>
  );
}

export function FoodifyFilm() {
  return (
    <Film
      shots={SHOTS}
      still="cook"
      scene="linear-gradient(135deg, #ffe3a0, #ffb81c)"
      label="Foodify in use: a customer orders a burger, the shop accepts and cooks it, a rider takes the delivery with a pickup code, and the customer follows it on a map until it arrives."
    >
      {(name, into) => {
        const at = names.indexOf(name);
        return (
          <div data-film="window" className="relative flex h-[640px] items-center justify-between px-10 text-[13px] leading-[18px] text-[#1a1917]">
            <Phone film="customer" app="Customer"><Customer at={at} into={into} /></Phone>
            <Phone film="shop" app="Shop"><Shop at={at} into={into} /></Phone>
            <Phone film="rider" app="Rider"><Rider at={at} into={into} /></Phone>
            {/* From the shop's code to where the rider types it. */}
            <span data-film="handover" className="absolute bottom-3 right-9 h-[520px] w-[690px]" />
          </div>
        );
      }}
    </Film>
  );
}
