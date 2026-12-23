"use client";

import { useEffect, useState } from "react";

export function ChaosButton() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!on) return;
    const root = document.documentElement;
    root.classList.add("chaos");
    const id = setTimeout(() => setOn(false), 2600);
    return () => {
      clearTimeout(id);
      root.classList.remove("chaos");
    };
  }, [on]);

  return (
    <button type="button" className="dotted-word" onClick={() => setOn(true)}>
      {on ? "But it works." : "Building something stupid"}
    </button>
  );
}
