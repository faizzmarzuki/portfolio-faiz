"use client";

import { IconBookmark, IconClock, IconHeart, IconPlayerPlayFilled, IconPlus, IconSearch, IconX } from "@tabler/icons-react";
import type { ReactNode } from "react";
import { Film, type Shot } from "@/components/film";
import { ingredients } from "@/lib/pancakes";

const QUESTION = "I’m out of eggs. What can I use?";
const SHOTS = {
  open: { length: 1900, screen: "feed", look: "window", pad: 44, max: 1, cursor: "card", caption: "Ladle is a feed of what people are cooking" },
  pick: { length: 1500, screen: "feed", look: "card", pad: 70, max: 1.6, cursor: "card", click: true, caption: "Ladle is a feed of what people are cooking" },
  recipe: { length: 1500, screen: "recipe", look: "window", pad: 44, max: 1, cursor: "more", caption: "Every recipe opens on its own page" },
  add: { length: 1700, screen: "recipe", look: "ingredients", pad: 26, max: 1.9, cursor: "more", click: true, caption: "Cooking for more people?" },
  four: { length: 2300, screen: "recipe", look: "ingredients", pad: 26, max: 1.9, cursor: "more", caption: "Every amount follows" },
  start: { length: 1500, screen: "recipe", look: "actions", pad: 60, max: 2, cursor: "cook", click: true, caption: "Press Cook, and it takes one step at a time" },
  step: { length: 1900, screen: "cook", look: "window", pad: 44, max: 1, cursor: "timer", click: true, caption: "Press Cook, and it takes one step at a time" },
  timer: { length: 3000, screen: "cook", look: "step", pad: 30, max: 1.9, cursor: "timer", caption: "The timer is part of the step" },
  ask: { length: 2700, screen: "cook", look: "chat", pad: 26, max: 1.8, cursor: "message", caption: "Lou helps when something is missing" },
  answer: { length: 3600, screen: "cook", look: "chat", pad: 26, max: 1.8, cursor: "message", caption: "Lou helps when something is missing" },
  watch: { length: 4200, screen: "video", look: "dialog", pad: 50, max: 1.7, cursor: "aside", caption: "A cooking video can become a recipe too" },
  found: { length: 2600, screen: "video", look: "dialog", pad: 50, max: 1.7, cursor: "result", caption: "You check it before anyone else sees it" },
} satisfies Record<string, Shot & { screen: "feed" | "recipe" | "cook" | "video" }>;

type Name = keyof typeof SHOTS;
const names = Object.keys(SHOTS) as Name[];

const cards = [
  [2, "Fluffy Blueberry Pancakes", "James Park", 25, "50% 70%"],
  [0, "Basil Pesto Farfalle", "Sofia Rossi", 20, "right"],
  [1, "Rainbow Salmon Bowl", "Maya Chen", 30, "center"],
  [9, "Spicy Miso Ramen", "Ethan Cole", 35, "center"],
  [11, "Strawberry Yogurt Cups", "Zoe Ellis", 10, "center"],
  [4, "Rustic Garden Pizza", "Anna Lee", 40, "center"],
  [6, "Mini Rye Loaves", "Maya Chen", 125, "center"],
] as const;

/* eslint-disable @next/next/no-img-element -- the camera enlarges these, so they must arrive at full size. */
const photo = (id: number | string) => `/work/ladle/${id}.webp`;
const Lou = ({ pose, className }: { pose: "hello" | "think" | "cheer"; className: string }) => (
  <img src={`/work/ladle/lou-${pose}.svg`} alt="" className={className} />
);

const grey = "rounded-[10px] bg-[#ededea] px-3.5 py-2 font-medium";

function Feed() {
  return (
    <div className="px-6">
      <div className="flex h-[76px] items-center gap-6">
        <img src="/work/ladle/logo-black.svg" alt="" className="size-[52px]" />
        {["Feed", "Following", "My recipes", "Saved"].map((page, i) => (
          <span key={page} className={i ? "text-[#636363]" : "font-medium"}>{page}</span>
        ))}
        <span className={`ml-auto flex w-[230px] items-center gap-2 text-[#636363] ${grey}`}><IconSearch size={16} />Search recipes...</span>
        <span className="flex items-center gap-1.5 rounded-xl bg-[#151515] px-4 py-2.5 font-semibold text-white"><IconPlus size={16} />Share a recipe</span>
      </div>
      <h3 className="mt-3 text-[40px] font-semibold leading-none tracking-[-0.03em]">What people are cooking</h3>
      <div className="mt-5 flex gap-2 text-[13px]">
        {["All recipes", "Breakfast", "Lunch", "Dinner", "Dessert", "Vegetarian", "Under 30 min"].map((kind, i) => (
          <span key={kind} className={i ? grey : "rounded-[10px] bg-[#151515] px-3.5 py-2 font-medium text-white"}>{kind}</span>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-4 gap-3">
        {cards.map(([id, title, cook, minutes, position], i) => (
          <div key={id} data-film={i ? undefined : "card"} className={`relative h-[250px] overflow-hidden rounded-[14px] text-white ${i ? "" : "col-span-2"}`}>
            <img src={photo(id)} alt="" style={{ objectPosition: position }} className="absolute inset-0 size-full object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent to-60%" />
            <span className="absolute right-3 top-3 rounded-[10px] bg-black/55 p-2"><IconBookmark size={18} /></span>
            <div className="absolute inset-x-4 bottom-3.5">
              <p className={`font-semibold tracking-[-0.02em] ${i ? "text-lg leading-5" : "text-[26px]"}`}>{title}</p>
              <p className="mt-1.5 flex justify-between text-xs">{cook}<span>{minutes} min</span></p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Recipe({ servings }: { servings: 2 | 4 }) {
  return (
    <div className="grid h-full grid-cols-2">
      <img src={photo(2)} alt="" className="h-[640px] w-full object-cover object-[50%_80%]" />
      <div className="px-11 pt-12">
        <div data-film="actions">
          <h3 className="text-[32px] font-semibold leading-9 tracking-[-0.03em]">Fluffy Blueberry Pancakes</h3>
          <p className="mt-2.5 flex items-center gap-2">
            <span className="grid size-6 place-items-center rounded-full bg-[#d4d4cf] text-xs font-semibold">J</span>
            James Park <IconHeart size={18} className="ml-2" /> 0
          </p>
          <div className="mt-5 flex gap-2.5">
            <span data-film="cook" className="flex items-center gap-2 rounded-xl bg-[#f5cf8e] px-5 py-2.5 font-semibold"><IconPlayerPlayFilled size={13} />Cook</span>
            {["Save", "Share", "Copy"].map((action) => <span key={action} className="rounded-xl bg-[#ededea] px-4 py-2.5 font-medium">{action}</span>)}
          </div>
        </div>
        <div data-film="ingredients" className="mt-7 border-t border-black/10 pt-5">
          <div className="flex items-center justify-between">
            <strong className="text-lg font-semibold">Ingredients</strong>
            <span className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-[10px] bg-[#ededea]">−</span>
              {servings} servings
              <span data-film="more" className="grid size-9 place-items-center rounded-[10px] bg-[#ededea]">+</span>
            </span>
          </div>
          <ul className="mt-2">
            {ingredients.map(({ name, amounts }) => (
              <li key={name} className="flex h-[41px] items-center gap-3 border-b border-black/10 text-[15px]">
                <span className="size-[18px] rounded border border-black/40" />
                <span key={servings} className="film-in font-medium">{amounts[servings - 1]}</span>
                {name === "egg" && servings > 2 ? "eggs" : name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Said({ mine, children }: { mine?: boolean; children: ReactNode }) {
  return <p className={`film-in w-fit max-w-[88%] rounded-2xl px-3.5 py-2.5 ${mine ? "self-end bg-[#151515] text-white" : "bg-[#ededea]"}`}>{children}</p>;
}

function Cook({ name, into }: { name: Name; into: number }) {
  const running = names.indexOf(name) > names.indexOf("step");
  // The clock runs faster than life, like the rest of the film.
  const left = 120 - (name === "timer" ? Math.floor(into / 100) : running ? 30 : 0);
  const chat = name === "ask" || name === "answer";
  const typed = name === "ask" ? QUESTION.slice(0, Math.max(0, Math.floor((into - 900) / 45))) : "";
  return (
    <div className="grid h-full grid-cols-[55fr_45fr]">
      <img src={photo("step-2")} alt="" className="h-[640px] w-full object-cover" />
      <div className="relative flex flex-col p-10">
        <p className="flex justify-between"><span className="flex items-center gap-2 font-medium"><IconX size={18} />Recipe</span><span className="text-[#636363]">Fluffy Blueberry Pancakes</span></p>
        <div className="mt-5 grid grid-cols-3 gap-1">{[1, 2, 3].map((n) => <span key={n} className={`h-[3px] ${n < 3 ? "bg-[#151515]" : "bg-[#d4d4cf]"}`} />)}</div>
        <div data-film="step" className="my-auto">
          <p className="text-[#636363]">Step 2 of 3</p>
          <p className="mt-3 text-[27px] font-medium leading-[34px] tracking-[-0.02em]">
            Melt butter in a skillet over medium heat. Cook small ladles of batter until bubbles form, then flip and cook until golden and set.
          </p>
          <p className="mt-6 flex items-center gap-3 rounded-xl bg-[#ededea] py-2 pl-4 pr-2 text-xl font-medium tabular-nums">
            <IconClock size={20} />
            {`${Math.floor(left / 60)}`.padStart(2, "0")}:{`${left % 60}`.padStart(2, "0")}
            <span data-film="timer" className="ml-auto rounded-[10px] bg-[#151515] px-4 py-2.5 text-sm text-white">{running ? "Pause" : "Start timer"}</span>
          </p>
        </div>
        <div className="grid grid-cols-[1fr_2.4fr] gap-3 text-center font-semibold"><span className="rounded-xl bg-[#ededea] py-3">Previous</span><span className="rounded-xl bg-[#f5cf8e] py-3">Next step</span></div>
        {chat && (
          <div className="absolute bottom-6 right-6 h-[500px] w-[372px]">
            <div data-film="chat" className="film-in flex h-full flex-col rounded-3xl border border-black/10 bg-[#f7f7f5] shadow-2xl">
              <p className="flex items-center justify-between border-b border-black/10 px-5 py-4 text-base font-semibold">Lou<IconX size={18} /></p>
              <div className="flex flex-1 flex-col justify-end gap-3 p-4">
                {name === "ask" ? (
                  <div className="my-auto text-center"><Lou pose="hello" className="mx-auto size-36" /><p className="mt-2 text-xl font-semibold">Cooking this one?</p></div>
                ) : (
                  <>
                    <Said mine>{QUESTION}</Said>
                    {into < 1100 ? <Lou pose="think" className="film-in size-24" /> : (
                      <Said>For pancakes, ¼ cup of mashed banana or unsweetened applesauce replaces one egg. They’ll be a little softer, so flip them gently.</Said>
                    )}
                  </>
                )}
              </div>
              <div className="flex gap-2 border-t border-black/10 p-3">
                <span data-film="message" className="flex-1 rounded-xl bg-[#ededea] px-3 py-2.5">
                  {typed || <span className="text-[#636363]">Ask about food or cooking…</span>}
                  {name === "ask" && <span className="film-caret" />}
                </span>
                <span className="rounded-xl bg-[#f5cf8e] px-4 py-2.5 font-semibold">Send</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Video({ found, into }: { found: boolean; into: number }) {
  const state = into < 1700 ? "Listening to the video…" : into < 3000 ? "Writing the recipe…" : "Cutting a clip for each step…";
  return (
    <div className="relative h-full">
      <Feed />
      <div className="absolute inset-0 grid place-items-center bg-black/55">
        <span data-film="aside" className="absolute bottom-24 right-52 size-4" />
        <div data-film="dialog" className="w-[460px] rounded-3xl bg-white p-8 text-center">
          <Lou key={`${found}`} pose={found ? "cheer" : "think"} className="film-in mx-auto size-40" />
          <h3 className="mt-3 text-[28px] font-semibold tracking-[-0.03em]">{found ? "Found a recipe" : state}</h3>
          {found ? (
            <>
              <p className="mt-1 text-[#636363]">Check the amounts before you share it.</p>
              <p data-film="result" className="film-in mt-5 rounded-xl bg-[#ededea] px-4 py-3 text-left"><strong className="block font-semibold">Basil Pesto Farfalle</strong><span className="text-[13px] text-[#636363]">4 ingredients · 3 steps</span></p>
            </>
          ) : (
            <>
              <p className="mt-1 tabular-nums text-[#636363]">{Math.min(99, Math.round(into / 43))}%</p>
              <p className="mt-5 text-[13px] text-[#636363]">This can take several minutes. You can close this and come back through Share a recipe.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function LadleFilm() {
  return (
    <Film
      shots={SHOTS}
      still="recipe"
      scene="linear-gradient(135deg, #f8dfae, #eab766)"
      label="Ladle in use: a recipe opens from the feed, its amounts change from two servings to four, cooking goes step by step with a timer, Lou suggests a swap for eggs, and a cooking video becomes a recipe draft."
    >
      {(name, into) => {
        const { screen } = SHOTS[name];
        return (
          <div data-film="window" className="h-[640px] overflow-hidden rounded-2xl bg-white text-sm text-[#151515] shadow-2xl">
            <div key={screen} className="film-in h-full">
              {screen === "feed" && <Feed />}
              {screen === "recipe" && <Recipe servings={name === "recipe" || name === "add" ? 2 : 4} />}
              {screen === "cook" && <Cook name={name} into={into} />}
              {screen === "video" && <Video found={name === "found"} into={into} />}
            </div>
          </div>
        );
      }}
    </Film>
  );
}
