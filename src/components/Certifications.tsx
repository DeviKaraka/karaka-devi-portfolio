"use client";

import { motion } from "framer-motion";
import { BadgeCheck, ExternalLink } from "lucide-react";
import { certifications } from "@/data/resumeData";

export default function Certifications() {
  return (
    <section id="certifications" className="section" aria-label="Certifications">
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="section-label"
      >
        Certifications
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-title"
      >
        Verified <span className="text-gradient">credentials</span>
      </motion.h2>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => (
          <motion.div
            key={cert.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            whileHover={{ y: -6 }}
            className="glass gradient-border relative rounded-2xl p-6"
          >
            <BadgeCheck className="mb-3 text-accent-blue" size={24} />
            <h3 className="mb-1 font-display text-base font-semibold leading-snug text-light-100">
              {cert.name}
            </h3>
            <p className="mb-3 text-sm text-light-200/70">{cert.issuer}</p>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-accent-blue/10 px-3 py-1 font-mono text-xs text-accent-blue">
                {cert.year}
              </span>
              {cert.link ? (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-light-200/70 hover:text-accent-purple"
                >
                  Verify <ExternalLink size={12} />
                </a>
              ) : (
                <span className="text-xs text-light-200/40">Add credential link</span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
