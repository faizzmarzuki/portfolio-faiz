import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { WorkGrid } from "@/components/work-grid";

export const metadata: Metadata = { title: "Work — Faiz Marzuki" };

export default function Work() {
  return (
    <main className="mx-auto max-w-[1360px] px-4 pt-[88px] sm:px-6">
      <Reveal className="flex justify-between gap-x-10 gap-y-5 max-md:flex-col">
        <h1 className="text-[22px] font-medium leading-7 tracking-[-0.02em]">Selected work</h1>
        <p className="max-w-[351px] leading-6 text-soft">
          Things I designed, built, or both. Details on each one are on the way.
        </p>
      </Reveal>
      <Reveal delay={0.08} className="mt-16 md:mt-[102px]">
        <WorkGrid />
      </Reveal>
    </main>
  );
}
