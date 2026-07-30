"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 });

  return (
    <motion.div
      id="scroll-progress"
      className="fixed left-0 top-0 z-50 h-1 w-full bg-grad-primary"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
