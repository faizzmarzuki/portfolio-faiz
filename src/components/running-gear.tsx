"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

const gear = [
  { src: "/running/bib.webp", alt: "Running bib that reads Faiz, always running", width: 640, height: 520, depth: 14, className: "gear--bib" },
  { src: "/running/shoe-cutout.webp", alt: "Paper cut-out photo of a white and cobalt blue ASICS Metaspeed Sky Tokyo running shoe", width: 934, height: 468, depth: -22, className: "gear--shoe" },
];

export function RunningGear() {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  // Touch screens keep the images still: dragging would block scrolling.
  const [mouse, setMouse] = useState(false);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    setMouse(true);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      px.set(e.clientX / innerWidth - 0.5);
      py.set(e.clientY / innerHeight - 0.5);
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, [px, py]);

  return (
    <div className="gear">
      {gear.map((item) => (
        <Item key={item.src} {...item} px={px} py={py} drag={mouse} />
      ))}
    </div>
  );
}

function Item({
  depth,
  className,
  px,
  py,
  drag,
  ...img
}: (typeof gear)[number] & {
  px: ReturnType<typeof useMotionValue<number>>;
  py: ReturnType<typeof useMotionValue<number>>;
  drag: boolean;
}) {
  const spring = { stiffness: 60, damping: 18 };
  const x = useSpring(useTransform(px, (v) => v * depth), spring);
  const y = useSpring(useTransform(py, (v) => v * depth), spring);

  return (
    <motion.div className={`gear__item ${className}`} style={{ x, y }}>
      <motion.img
        {...img}
        loading="lazy"
        draggable={false}
        drag={drag}
        dragMomentum={false}
        whileDrag={{ scale: 1.05 }}
      />
    </motion.div>
  );
}
