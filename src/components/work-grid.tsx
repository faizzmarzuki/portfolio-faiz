"use client";

import { type MotionValue, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Selection } from "@/components/selection";
import { SpaceLink } from "@/components/spaces";
import { projects } from "@/constant/const";

type Shift = { x: number; y: number; rotate: number };
const FAN_SCALE = 0.38;
const middle = (projects.length - 1) / 2;

/** Project cards. With `fan` they start as a hand of cards and deal themselves out on scroll. */
export function WorkGrid({ fan = false }: { fan?: boolean }) {
  const grid = useRef<HTMLDivElement>(null);
  const [shifts, setShifts] = useState<Shift[] | null>(null);
  const still = useReducedMotion();

  // How far each card sits from its place in the hand. One column (phones) has no hand.
  useEffect(() => {
    if (!fan || still) return;
    const el = grid.current!;
    const measure = () => {
      if (innerWidth < 768) return setShifts(null);
      const width = el.offsetWidth;
      setShifts(
        Array.from(el.querySelectorAll<HTMLElement>("article"), (card, i) => {
          const off = i - middle;
          return {
            x: width / 2 + off * width * 0.05 - (card.offsetLeft + card.offsetWidth / 2),
            y: 40 + off * off * 4 - (card.offsetTop + card.offsetHeight / 2),
            rotate: off * 4,
          };
        })
      );
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [fan, still]);

  const { scrollYProgress } = useScroll({ target: grid, offset: ["start 0.95", "start 0.12"] });
  const dealt = useTransform(scrollYProgress, [0.5, 1], [0, 1]);
  const frame = useTransform(scrollYProgress, [0.85, 1], [0, 1]);

  return (
    <div ref={grid} className="relative grid gap-6 md:grid-cols-2">
      {projects.map((project, i) => (
        <Card key={project.name} {...project} shift={shifts?.[i]} dealt={dealt} />
      ))}
      {shifts && (
        <motion.div aria-hidden style={{ opacity: frame }} className="pointer-events-none absolute inset-0">
          <Selection label="Auto layout" className="selection--purple" />
        </motion.div>
      )}
    </div>
  );
}

function Card({
  name,
  role,
  cover,
  note,
  href,
  shift = { x: 0, y: 0, rotate: 0 },
  dealt,
}: (typeof projects)[number] & { shift?: Shift; dealt: MotionValue<number> }) {
  const flat = !shift.x && !shift.y;
  const x = useTransform(dealt, (v) => shift.x * (1 - v));
  const y = useTransform(dealt, (v) => shift.y * (1 - v));
  const rotate = useTransform(dealt, (v) => shift.rotate * (1 - v));
  const scale = useTransform(dealt, (v) => (flat ? 1 : FAN_SCALE + (1 - FAN_SCALE) * v));

  return (
    <motion.article style={{ x, y, rotate, scale }} className="surface group relative rounded-[20px] p-2">
      <div className="relative aspect-square overflow-hidden rounded-xl sm:aspect-[16/10]">
        <Image
          src={cover}
          alt=""
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex items-center justify-between gap-4 px-2 pb-2 pt-4">
        <div className="min-w-0">
          <h2 className="font-medium leading-5">
            {/* The link stretches over the whole card. */}
            <SpaceLink href={href} className="after:absolute after:inset-0 after:rounded-[20px]">{name}</SpaceLink>
          </h2>
          <p className="mt-1 text-sm leading-[18px] text-soft">{role}</p>
        </div>
        <span className="shrink-0 rounded-full bg-chip px-2 py-0.5 text-xs font-medium text-soft">{note}</span>
      </div>
    </motion.article>
  );
}
