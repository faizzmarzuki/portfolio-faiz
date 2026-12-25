"use client";

import Image from "next/image";
import { useState } from "react";
import { Switch } from "@/components/switch";

const browsers = [
  { name: "Chromium", passed: true },
  { name: "Firefox", passed: true },
  { name: "WebKit", passed: false },
];

/** The same phone page in three browsers. The switch paints the pixels that differ. */
export function BrowserCompare() {
  const [marked, setMarked] = useState(false);
  return (
    <div className="relative overflow-hidden rounded-2xl bg-card px-4 pb-20 pt-6 sm:px-10 sm:pt-12">
      <div className="mx-auto grid max-w-[760px] grid-cols-3 gap-3 sm:gap-8">
        {browsers.map(({ name, passed }) => (
          <div key={name} className="min-w-0">
            <p className="flex items-center justify-between gap-1 text-xs font-medium max-sm:flex-col sm:text-sm">
              {name}
              <span className={`rounded-md px-2 py-0.5 text-xs ${passed ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-700"}`}>
                {passed ? "Passed" : "Failed"}
              </span>
            </p>
            <div className="relative mt-3 aspect-[390/844] overflow-hidden rounded-xl border border-line sm:rounded-2xl">
              <Image src={`/work/flowt/${passed ? "phone" : "phone-webkit"}.webp`} alt="" fill sizes="240px" className="object-cover" />
              {!passed && (
                <Image
                  src="/work/flowt/phone-webkit-diff.webp"
                  alt=""
                  fill
                  sizes="240px"
                  className={`object-cover transition-opacity duration-300 ${marked ? "" : "opacity-0"}`}
                />
              )}
            </div>
          </div>
        ))}
      </div>
      <Switch label="Pixel changes" on={marked} change={setMarked} />
    </div>
  );
}
