"use client";

import { motion } from "framer-motion";
import { Briefcase, CheckCircle2, Award } from "lucide-react";
import { experience } from "@/data/resumeData";

export default function Experience() {
  return (
    <section id="experience" className="section" aria-label="Experience">
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="section-label"
      >
        Experience
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-title"
      >
        Where I've applied it <span className="text-gradient">in the real world</span>
      </motion.h2>

      <div className="relative mt-10 border-l-2 border-accent-blue/25 pl-8">
        {experience.map((job, i) => (
          <motion.div
            key={job.role + job.company}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="relative mb-10 last:mb-0"
          >
            <span className="absolute -left-[2.55rem] top-1 flex h-8 w-8 items-center justify-center rounded-full bg-grad-primary shadow-glow-blue">
              <Briefcase size={15} className="text-white" />
            </span>

            <div className="glass rounded-2xl p-6">
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-light-100">{job.role}</h3>
                <span className="font-mono text-xs text-accent-blue">{job.duration}</span>
              </div>
              <p className="mb-4 text-sm text-light-200/70">
                {job.company} · {job.location}
              </p>

              <ul className="mb-4 space-y-2">
                {job.responsibilities.map((r) => (
                  <li key={r} className="flex gap-2 text-sm leading-relaxed text-light-200/85">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent-cyan" />
                    {r}
                  </li>
                ))}
              </ul>

              <div className="mb-4 flex flex-wrap gap-2">
                {job.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-accent-blue/30 bg-accent-blue/10 px-3 py-1 text-xs font-medium text-light-100"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {job.achievements.length > 0 && (
                <div className="border-t border-white/10 pt-4">
                  {job.achievements.map((a) => (
                    <p key={a} className="flex gap-2 text-xs text-light-200/70">
                      <Award size={14} className="mt-0.5 shrink-0 text-accent-purple" />
                      {a}
                    </p>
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
