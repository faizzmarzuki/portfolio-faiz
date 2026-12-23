"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { avatar } from "@/constant/const";
import { nowState } from "@/lib/now";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const klFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kuala_Lumpur",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function readClock() {
  const parts = Object.fromEntries(
    klFormat.formatToParts(new Date()).map((p) => [p.type, p.value])
  );
  return {
    hour: parts.hour,
    minute: parts.minute,
    ...nowState(DAYS.indexOf(parts.weekday), Number(parts.hour)),
  };
}

export function NowCard({ weather }: { weather: string | null }) {
  // Null until mounted: the server's clock would not match the browser's.
  const [now, setNow] = useState<ReturnType<typeof readClock> | null>(null);

  useEffect(() => {
    setNow(readClock());
    const id = setInterval(() => setNow(readClock()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="surface p-4">
      <div className="flex items-center gap-3">
        <span className="relative shrink-0">
          <Image src={avatar} alt="" width={28} height={28} className="rounded-full" />
          <span
            className="now-dot"
            style={{ "--dot": now?.color ?? "var(--soft)" } as React.CSSProperties}
          />
        </span>
        <div className="min-w-0 flex-1 text-sm leading-5">
          <p className="font-medium">{now?.state ?? "Checking in"}</p>
          <p className="truncate text-soft">{now?.activity ?? "…"}</p>
        </div>
        <span className="rounded-full bg-chip px-2.5 py-1 text-sm font-medium tabular-nums">
          {now?.hour ?? "--"}
          <span className="now-colon">:</span>
          {now?.minute ?? "--"}
        </span>
      </div>
      <div className="mt-4 border-t border-line pt-3 text-sm leading-[22px] text-soft">
        <p>
          Based in <span className="font-medium text-fg">Kuala Lumpur</span>, Malaysia
        </p>
        {weather && <p>{weather}</p>}
      </div>
    </div>
  );
}
