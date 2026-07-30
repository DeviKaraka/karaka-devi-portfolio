"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { achievements } from "@/data/resumeData";

export default function Achievements() {
  return (
    <section id="achievements" className="section" aria-label="Achievements">
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="section-label"
      >
        Achievements
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-title"
      >
        Milestones along the <span className="text-gradient">way</span>
      </motion.h2>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((a, i) => {
          const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[a.icon] ?? Icons.Star;
          return (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6, rotate: -1 }}
              className="glass flex flex-col items-start rounded-2xl p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-grad-primary shadow-glow-purple">
                <Icon size={22} className="text-white" />
              </div>
              <h3 className="mb-1 font-display text-base font-semibold text-light-100">{a.title}</h3>
              <p className="text-sm leading-relaxed text-light-200/75">{a.detail}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
