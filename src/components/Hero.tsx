"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Download, ArrowRight, Code2, ChefHat } from "lucide-react";
import { personal } from "@/data/resumeData";
import ParticlesBackground from "./ParticlesBackground";

function useTypingEffect(words: string[], typingSpeed = 70, pause = 1600) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typingSpeed);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), typingSpeed / 2);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typingSpeed, pause]);

  return text;
}

const socials = [
  { icon: Github, href: personal.github, label: "GitHub" },
  { icon: Linkedin, href: personal.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
  { icon: Code2, href: personal.leetcode, label: "LeetCode" },
  { icon: ChefHat, href: personal.codechef, label: "CodeChef" },
];

export default function Hero() {
  const typed = useTypingEffect(personal.roles);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
      aria-label="Introduction"
    >
      <ParticlesBackground />

      <div className="section relative z-10 grid items-center gap-12 py-0 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-label"
          >
            Hi, I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl"
          >
            <span className="text-gradient">{personal.name}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 h-9 font-mono text-lg text-light-200 sm:text-xl"
          >
            <span className="typing-caret pr-1">{typed}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-light-200/80 sm:text-lg"
          >
            {personal.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href={personal.resumeFile}
              download
              className="flex items-center gap-2 rounded-full bg-grad-primary px-6 py-3 text-sm font-medium text-white shadow-glow-blue transition hover:opacity-90"
            >
              <Download size={16} /> Download Resume
            </a>
            <a
              href="#contact"
              className="glass flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-light-100 transition hover:shadow-glow-purple"
            >
              Get in Touch <ArrowRight size={16} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-9 flex items-center gap-3"
          >
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-light-100 transition hover:-translate-y-1 hover:shadow-glow-purple"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto hidden aspect-square w-full max-w-sm md:block"
        >
          <div className="absolute inset-0 animate-spin-slow rounded-full bg-grad-mesh opacity-30 blur-2xl" />
          <div className="glass-strong relative flex h-full w-full items-center justify-center rounded-[2.5rem] shadow-glass">
            <div className="animate-float text-center">
              <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-2xl bg-grad-primary text-3xl font-bold text-white shadow-glow-purple">
                KD
              </div>
              <p className="font-mono text-xs text-light-200/70">Power Platform</p>
              <p className="font-mono text-xs text-light-200/70">Data Analytics</p>
              <p className="font-mono text-xs text-light-200/70">AI / ML</p>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-light-200/60 sm:flex"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className="font-mono text-[11px] uppercase tracking-widest">Scroll</span>
        <div className="h-9 w-5 rounded-full border border-light-200/30 p-1">
          <div className="h-2 w-full rounded-full bg-accent-blue" />
        </div>
      </motion.a>
    </section>
  );
}
