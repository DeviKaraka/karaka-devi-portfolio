"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "@/data/resumeData";

export default function Education() {
  return (
    <section id="education" className="section" aria-label="Education">
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="section-label"
      >
        Education
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-title"
      >
        Academic <span className="text-gradient">foundation</span>
      </motion.h2>

      <div className="relative mt-10 border-l-2 border-accent-purple/25 pl-8">
        {education.map((ed, i) => (
          <motion.div
            key={ed.degree}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="relative mb-8 last:mb-0"
          >
            <span className="absolute -left-[2.55rem] top-1 flex h-8 w-8 items-center justify-center rounded-full bg-grad-primary shadow-glow-purple">
              <GraduationCap size={15} className="text-white" />
            </span>

            <div className="glass rounded-2xl p-6">
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-light-100">{ed.degree}</h3>
                <span className="font-mono text-xs text-accent-purple">{ed.duration}</span>
              </div>
              <p className="mb-3 text-sm text-light-200/70">
                {ed.institution} · {ed.location}
              </p>
              <p className="mb-3 inline-block rounded-full bg-accent-purple/10 px-3 py-1 text-xs font-medium text-accent-purple">
                {ed.detail}
              </p>
              {ed.coursework.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {ed.coursework.map((c) => (
                    <span
                      key={c}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-light-200/80"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
