"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { journey } from "@/components/spaces";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const [arrived] = useState(journey.moved); // Slid in from another page: be there already.
  return (
    <motion.div
      className={className}
      data-reveal
      initial={arrived ? false : { opacity: 0, y: 16, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
