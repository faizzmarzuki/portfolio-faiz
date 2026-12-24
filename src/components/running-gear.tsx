"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { album } from "@/constant/const";

type Thing = { src: string; alt: string; width: number; height: number; depth: number; className: string };

const gear: Thing[] = [
  { src: album.cover, alt: `${album.name} by ${album.artist}, album cover cut out of paper`, width: 280, height: 280, depth: -10, className: "gear--album" },
  { src: "/running/bib.webp", alt: "Running bib that reads Faiz, always running", width: 320, height: 260, depth: 14, className: "gear--bib" },
  { src: "/running/xtep-cutout.webp", alt: "Xtep running shoe cut out of paper", width: 935, height: 445, depth: 10, className: "gear--xtep" },
  { src: "/running/medal-cutout.webp", alt: "Pos Malaysia Run 2026 finisher medal cut out of paper", width: 936, height: 1117, depth: -12, className: "gear--medal" },
];

export function RunningGear() {
  return <Floaters things={gear} />;
}

/** Things around the text that drift with the pointer and can be dragged. */
export function Floaters({ things, className = "" }: { things: Thing[]; className?: string }) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const [mouse, setMouse] = useState(false); // Touch keeps scrolling the page instead of dragging.

  useEffect(() => setMouse(matchMedia("(pointer: fine)").matches), []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      px.set(e.clientX / innerWidth - 0.5);
      py.set(e.clientY / innerHeight - 0.5);
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, [px, py]);

  return (
    <div className={`gear ${className}`}>
      {things.map((item, i) => (
        <Item key={item.src} {...item} px={px} py={py} mouse={mouse} delay={i * 0.07} />
      ))}
    </div>
  );
}

function Item({
  depth,
  className,
  px,
  py,
  mouse,
  delay,
  ...img
}: Thing & {
  px: ReturnType<typeof useMotionValue<number>>;
  py: ReturnType<typeof useMotionValue<number>>;
  mouse: boolean;
  delay: number;
}) {
  const spring = { stiffness: 60, damping: 18 };
  const x = useSpring(useTransform(px, (v) => v * depth), spring);
  const y = useSpring(useTransform(py, (v) => v * depth), spring);

  return (
    <motion.div
      className={`gear__item ${className}`}
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1, transition: { type: "spring", stiffness: 320, damping: 20, delay } }}
    >
      <motion.div className="gear__drag" drag={mouse} dragMomentum={false} whileDrag={{ scale: 1.05 }}>
        <div className="gear__cut">
          <Image {...img} alt={img.alt} sizes="180px" draggable={false} />
        </div>
      </motion.div>
    </motion.div>
  );
}
