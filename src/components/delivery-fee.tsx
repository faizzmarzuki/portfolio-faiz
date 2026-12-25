"use client";

import { useState } from "react";

const FREE = 2; // km covered by the first stretch
const PER_KM = 0.8;

/** Foodify's pay rule: both sides grow by the same amount for each km after the first two. */
export function DeliveryFee() {
  const [km, setKm] = useState(4);
  const extra = Math.max(0, km - FREE) * PER_KM;
  return (
    <div className="rounded-2xl bg-[#ffb81c] px-5 py-10 text-[#1a1917] sm:px-16 sm:py-14">
      <dl className="grid grid-cols-2 gap-4">
        {[
          ["Customer pays", 3 + extra],
          ["Rider earns", 5 + extra],
        ].map(([label, amount]) => (
          <div key={label}>
            <dt className="text-sm font-medium">{label}</dt>
            <dd className="text-[28px] font-semibold tabular-nums leading-tight tracking-[-0.03em] sm:text-[52px]">RM {Number(amount).toFixed(2)}</dd>
          </div>
        ))}
      </dl>
      <label className="mt-8 flex justify-between text-sm font-medium" htmlFor="distance">
        Distance to the door <span className="tabular-nums">{km} km</span>
      </label>
      <input id="distance" type="range" min={1} max={12} value={km} onChange={(e) => setKm(Number(e.target.value))} className="mt-3 h-8 w-full accent-[#1a1917]" />
    </div>
  );
}
