"use client";

import Image from "next/image";
import { useState } from "react";
import { ingredients } from "@/lib/pancakes";

/** Ladle's servings buttons: change how many people eat, and the amounts follow. */
export function Servings() {
  const [count, setCount] = useState(2);
  const button = "grid size-10 place-items-center rounded-xl bg-[#ededea] text-lg disabled:opacity-40";
  return (
    <div className="grid overflow-hidden rounded-2xl bg-white text-[#151515] sm:grid-cols-2">
      <div className="relative min-h-[220px]">
        <Image src="/work/ladle/2.webp" alt="A stack of blueberry pancakes" fill sizes="(min-width: 640px) 550px, 100vw" className="object-cover object-[50%_75%]" />
      </div>
      <div className="p-5 sm:p-10">
        <div className="flex items-center justify-between gap-3">
          <strong className="text-lg font-semibold">Ingredients</strong>
          <div className="flex items-center gap-3 text-sm">
            <button type="button" aria-label="Fewer servings" disabled={count === 1} onClick={() => setCount(count - 1)} className={button}>−</button>
            <span aria-live="polite" className="w-[74px] text-center tabular-nums">{count} {count === 1 ? "serving" : "servings"}</span>
            <button type="button" aria-label="More servings" disabled={count === 4} onClick={() => setCount(count + 1)} className={button}>+</button>
          </div>
        </div>
        <ul className="mt-3">
          {ingredients.map(({ name, amounts }) => (
            <li key={name} className="grid grid-cols-[84px_minmax(0,1fr)] border-b border-black/10 py-2.5 last:border-0">
              <span key={count} className="film-in font-medium">{amounts[count - 1]}</span>
              {name === "egg" && count > 2 ? "eggs" : name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
