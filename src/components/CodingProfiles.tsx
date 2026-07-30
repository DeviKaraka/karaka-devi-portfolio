"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { codingProfiles } from "@/data/resumeData";

export default function CodingProfiles() {
  return (
    <section id="coding-profiles" className="section" aria-label="Coding profiles">
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="section-label"
      >
        Coding Profiles
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-title"
      >
        Where I <span className="text-gradient">practice & compete</span>
      </motion.h2>
      <p className="mb-8 max-w-2xl text-sm text-light-200/60">
        Handles below marked as placeholders are inferred from GitHub — replace with your real profile URLs.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {codingProfiles.map((p, i) => {
          const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[p.icon] ?? Icons.Code2;
          return (
            <motion.a
              key={p.platform}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass group relative flex flex-col items-start overflow-hidden rounded-2xl p-6"
            >
              <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-grad-primary opacity-10 blur-xl transition group-hover:opacity-30" />
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-grad-primary/20 text-accent-blue">
                <Icon size={20} />
              </div>
              <h3 className="font-display text-base font-semibold text-light-100">{p.platform}</h3>
              <p className="mb-3 font-mono text-xs text-light-200/50">@{p.handle}</p>
              <p className="mb-4 text-sm text-light-200/75">{p.stat}</p>
              <span className="mt-auto flex items-center gap-1 text-xs font-medium text-accent-blue">
                Visit profile <ArrowUpRight size={14} />
              </span>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}
