"use client";

import Image from "next/image";
import { useState } from "react";
import { Switch } from "@/components/switch";

/** The everdays.co room at two times of day. */
export function DayNight() {
  const [day, setDay] = useState(false);
  return (
    <div className="relative aspect-[1152/640] overflow-hidden rounded-2xl bg-black max-sm:aspect-[4/5]">
      {["night", "day"].map((time) => (
        <Image
          key={time}
          src={`/work/everdays/${time}.webp`}
          alt={time === "night" ? "The studio room, lit by lamps and the projector" : ""}
          fill
          sizes="(min-width: 640px) 1100px, 850px"
          className={`object-cover transition-opacity duration-1000 max-sm:object-[45%_50%] ${time === "day" && !day ? "opacity-0" : ""}`}
        />
      ))}
      <Switch label="Daytime" on={day} change={setDay} />
    </div>
  );
}
