import Image from "next/image";
import { EditedIntro } from "@/components/edited-intro";
import { Reveal } from "@/components/reveal";
import { Floaters } from "@/components/running-gear";
import { Selection } from "@/components/selection";
import { SpaceLink } from "@/components/spaces";
import { WorkGrid } from "@/components/work-grid";
import { email, experience, homeIntro } from "@/constant/const";

const now = experience[0];
const size = { alt: "", width: 280, height: 280 };
const tools = [
  { ...size, src: "/tools/macbook.webp", depth: -14, className: "left-[11%] top-[14%] w-[110px] -rotate-6" },
  { ...size, src: "/tools/figma.webp", depth: 10, className: "left-[56%] top-[6%] w-[84px] rotate-6" },
  { ...size, src: "/tools/claude.webp", depth: 16, className: "left-[79%] top-[29%] w-[92px] rotate-12" },
  { ...size, src: "/tools/spotify.webp", depth: 12, className: "left-[16%] top-[66%] w-[96px] -rotate-12" },
  { ...size, src: "/tools/chatgpt.webp", depth: -12, className: "left-[73%] top-[73%] w-[100px] rotate-6" },
];

export default function Home() {
  return (
    <main>
      <section className="relative flex min-h-svh items-center justify-center px-7 pb-32 pt-24">
        <Floaters things={tools} className="gear--home" />
        <div className="relative w-full max-w-[370px]">
          <EditedIntro copy={homeIntro}>
            <Reveal delay={0.05} className="mt-8 text-[22px] leading-7 tracking-[-0.02em]">
              <h1>
                I’m{" "}
                <span className="relative ml-1.5 inline-block">
                  Faiz Marzuki
                  <Selection className="selection--purple !-inset-x-1.5 !-inset-y-0.5" />
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.08} className="mb-7 mt-3 flex items-center gap-3 text-sm">
              Currently at
              <span className="surface flex items-center gap-2 !rounded-xl px-3 py-2 font-medium">
                <Image src={now.logo} alt="" width={18} height={18} className="rounded" />
                {now.company}
              </span>
            </Reveal>
          </EditedIntro>
          <Reveal delay={0.3} className="mt-7 flex gap-3.5">
            <a href={`mailto:${email}`} className="cta">Email me</a>
            <SpaceLink href="/work" className="cta cta--blue">Work</SpaceLink>
          </Reveal>
          <Reveal delay={0.35} className="mt-3 text-xs text-soft max-sm:hidden">
            Press <kbd className="rounded bg-chip px-1.5 py-0.5 font-sans font-medium text-fg">C</kbd>{" "}
            to leave a comment anywhere
          </Reveal>
        </div>
      </section>

      <section aria-label="Selected work" className="mx-auto max-w-[1360px] px-4 pt-24 sm:px-6">
        <WorkGrid fan />
      </section>
    </main>
  );
}
