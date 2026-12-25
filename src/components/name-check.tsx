"use client";

import Image from "next/image";
import { useState } from "react";
import { Switch } from "@/components/switch";

/** Post four, with and without the product's name in it. */
export function NameCheck() {
  const [named, setNamed] = useState(false);
  return (
    <div className="relative isolate overflow-hidden rounded-2xl px-4 pb-24 pt-10 sm:pt-16">
      <Image src="/work/softsell/station.webp" alt="" fill sizes="1100px" className="-z-10 object-cover" />
      <div className="mx-auto max-w-[520px] rounded-2xl bg-white text-[#100e10] shadow-2xl">
        <p className="flex justify-between gap-4 border-b border-[#e8e6e8] px-5 py-3.5 text-sm">
          <strong className="font-semibold">Post 4</strong>
          <span aria-live="polite" className={named ? "font-medium text-[#b4083a]" : "text-[#646064]"}>
            {named ? "Names the product" : "Ready to copy"}
          </span>
        </p>
        <p lang="ms" className="p-5 text-lg leading-7">
          so sekarang aku pakai{" "}
          <mark className={`rounded px-1 transition-colors ${named ? "bg-[#fdecf1] text-[#b4083a]" : "bg-[#fff0ec] text-inherit"}`}>
            {named ? "Rak kasut lipat" : "yang ni"}
          </mark>{" "}
          kat depan pintu. buka lipatan terus boleh guna, tak payah skru.
        </p>
      </div>
      <Switch label="Name the product" on={named} change={setNamed} />
    </div>
  );
}
