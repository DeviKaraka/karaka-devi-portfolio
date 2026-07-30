"use client";

import { motion } from "framer-motion";
import { GraduationCap, Target, Sparkles, ShieldCheck } from "lucide-react";
import { about, education } from "@/data/resumeData";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08 },
  }),
};

export default function About() {
  return (
    <section id="about" className="section" aria-label="About me">
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="section-label"
      >
        About Me
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-title"
      >
        Turning manual processes into <span className="text-gradient">intelligent systems</span>
      </motion.h2>

      <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          {about.bio.map((para, i) => (
            <motion.p
              key={i}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="mb-4 leading-relaxed text-light-200/85"
            >
              {para}
            </motion.p>
          ))}

          <motion.div
            variants={fadeUp}
            custom={3}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="glass mt-6 flex items-start gap-3 rounded-2xl p-5"
          >
            <Target className="mt-1 shrink-0 text-accent-purple" size={20} />
            <div>
              <p className="mb-1 font-display text-sm font-semibold text-light-100">Career Objective</p>
              <p className="text-sm leading-relaxed text-light-200/80">{about.objective}</p>
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col gap-6">
          {/* Education summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-6"
          >
            <div className="mb-4 flex items-center gap-2">
              <GraduationCap className="text-accent-blue" size={20} />
              <h3 className="font-display text-lg font-semibold">Education Summary</h3>
            </div>
            <ul className="space-y-3">
              {education.map((ed) => (
                <li key={ed.degree} className="border-l-2 border-accent-blue/40 pl-4">
                  <p className="text-sm font-medium text-light-100">{ed.degree}</p>
                  <p className="text-xs text-light-200/70">
                    {ed.institution} · {ed.duration}
                  </p>
                  <p className="text-xs text-accent-blue">{ed.detail}</p>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Areas of interest */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-6"
          >
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="text-accent-purple" size={20} />
              <h3 className="font-display text-lg font-semibold">Areas of Interest</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {about.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-accent-purple/30 bg-accent-purple/10 px-3 py-1.5 text-xs font-medium text-light-100"
                >
                  {interest}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Strengths */}
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {about.strengths.map((s, i) => (
          <motion.div
            key={s.title}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            className="glass rounded-2xl p-5"
          >
            <ShieldCheck className="mb-3 text-accent-cyan" size={20} />
            <p className="mb-1 font-display text-sm font-semibold text-light-100">{s.title}</p>
            <p className="text-xs leading-relaxed text-light-200/70">{s.detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
