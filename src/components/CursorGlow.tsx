"use client";

import { useEffect, useState } from "react";

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className="pointer-events-none fixed z-40 hidden h-72 w-72 rounded-full mix-blend-screen md:block"
      style={{
        left: pos.x - 144,
        top: pos.y - 144,
        background:
          "radial-gradient(circle, rgba(124,108,255,0.18) 0%, rgba(91,140,255,0.08) 45%, transparent 70%)",
        transition: "left 0.12s ease-out, top 0.12s ease-out",
      }}
      aria-hidden="true"
    />
  );
}
