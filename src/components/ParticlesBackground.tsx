"use client";

import { useMemo } from "react";

export default function ParticlesBackground() {
  // Deterministic pseudo-random particle field (no external deps, SSR-safe)
  const particles = useMemo(() => {
    return Array.from({ length: 34 }).map((_, i) => {
      const seed = i * 137.508; // golden angle for even distribution
      return {
        left: (seed % 100).toFixed(2),
        top: ((seed * 1.618) % 100).toFixed(2),
        size: 1 + (i % 3),
        delay: (i % 10) * 0.4,
        duration: 6 + (i % 6),
      };
    });
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Animated gradient blobs */}
      <div className="blob absolute -top-32 -left-32 h-96 w-96 rounded-full bg-accent-blue animate-blob" />
      <div className="blob absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-accent-purple animate-blob [animation-delay:4s]" />
      <div className="blob absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-accent-pink animate-blob [animation-delay:8s]" />

      {/* Floating particles */}
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-accent-cyan/60 animate-float"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
