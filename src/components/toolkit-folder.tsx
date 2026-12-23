"use client";

import { type CSSProperties, useState } from "react";
import Image from "next/image";

// x, y and tilt are where each icon lands when the folder is open.
const tools = [
  { name: "React", icon: "react", width: 82, x: -192, y: -8, tilt: -15 },
  { name: "Next.js", icon: "nextjs", width: 80, x: -128, y: -26, tilt: -10 },
  { name: "Vue", icon: "vue", width: 84, x: -64, y: -38, tilt: -4 },
  { name: "Node.js", icon: "nodejs", width: 80, x: 0, y: -44, tilt: 0 },
  { name: "Laravel", icon: "laravel", width: 80, x: 64, y: -38, tilt: 4 },
  { name: "MongoDB", icon: "mongodb", width: 80, x: 128, y: -26, tilt: 10 },
  { name: "MySQL", icon: "mysql", width: 84, x: 192, y: -8, tilt: 15 },
];

export function ToolkitFolder() {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      className="folder"
      data-open={open}
      aria-expanded={open}
      aria-label={`Toolkit: ${tools.map((t) => t.name).join(", ")}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={() => setOpen(false)}
      // A mouse click would only fight the hover; touch and keyboard toggle.
      onClick={(e) => {
        const type = (e.nativeEvent as PointerEvent).pointerType;
        if (type !== "mouse") setOpen(!open);
      }}
    >
      <span className="folder__back" />
      {tools.map(({ name, icon, width, x, y, tilt }, i) => (
        <span
          key={name}
          className="folder__item"
          style={
            { "--i": i, "--w": `${width}px`, "--x": `${x}px`, "--y": `${y}px`, "--r": `${tilt}deg` } as CSSProperties
          }
        >
          <Image src={`/tools/${icon}.webp`} alt="" width={280} height={280} unoptimized />
          <span className="folder__name">{name}</span>
        </span>
      ))}
      <span className="folder__front">
        <span className="text-base font-medium">Toolkit</span>
        <span className="text-sm opacity-80">{tools.length} items</span>
      </span>
    </button>
  );
}
