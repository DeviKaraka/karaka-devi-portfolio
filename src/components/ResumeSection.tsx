"use client";

import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";
import { personal } from "@/data/resumeData";

export default function ResumeSection() {
  return (
    <section id="resume" className="section" aria-label="Resume">
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="section-label"
      >
        Resume
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-title"
      >
        My full <span className="text-gradient">resume</span>
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass overflow-hidden rounded-3xl"
      >
        <div className="flex flex-col items-center justify-between gap-4 border-b border-white/10 p-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <FileText className="text-accent-blue" size={22} />
            <div>
              <p className="font-display text-base font-semibold text-light-100">
                {personal.name} — Resume
              </p>
              <p className="text-xs text-light-200/60">PDF · Updated 2026</p>
            </div>
          </div>
          <a
            href={personal.resumeFile}
            download
            className="flex items-center gap-2 rounded-full bg-grad-primary px-5 py-2.5 text-sm font-medium text-white shadow-glow-blue transition hover:opacity-90"
          >
            <Download size={16} /> Download PDF
          </a>
        </div>

        {/* Embedded PDF viewer */}
        <div className="aspect-[4/5] w-full bg-base-800 sm:aspect-[8/9] md:aspect-[16/9]">
          <object
            data={`${personal.resumeFile}#view=FitH`}
            type="application/pdf"
            className="h-full w-full"
            aria-label={`${personal.name} resume PDF preview`}
          >
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center">
              <FileText size={32} className="text-light-200/50" />
              <p className="text-sm text-light-200/70">
                Your browser can&apos;t preview PDFs inline. Use the download button above instead.
              </p>
            </div>
          </object>
        </div>
      </motion.div>
    </section>
  );
}
