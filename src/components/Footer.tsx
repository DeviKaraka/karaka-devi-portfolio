"use client";

import { Github, Linkedin, Mail, Code2, ChefHat, Heart } from "lucide-react";
import { navLinks, personal } from "@/data/resumeData";

const socials = [
  { icon: Github, href: personal.github, label: "GitHub" },
  { icon: Linkedin, href: personal.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
  { icon: Code2, href: personal.leetcode, label: "LeetCode" },
  { icon: ChefHat, href: personal.codechef, label: "CodeChef" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-base-900/60">
      <div className="section grid gap-10 py-14 sm:grid-cols-3">
        <div>
          <a href="#hero" className="font-display text-lg font-semibold">
            <span className="text-gradient">{personal.name}</span>
          </a>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-light-200/70">{personal.headline}</p>
        </div>

        <div>
          <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wide text-light-100">
            Quick Links
          </h3>
          <ul className="grid grid-cols-2 gap-2.5">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-light-200/70 transition hover:text-accent-blue">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wide text-light-100">
            Connect
          </h3>
          <div className="flex flex-wrap gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="glass flex h-10 w-10 items-center justify-center rounded-full text-light-100 transition hover:-translate-y-1 hover:shadow-glow-purple"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <p className="section flex flex-col items-center gap-1 py-0 text-center text-xs text-light-200/50 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} {personal.name}. All rights reserved.</span>
          <span className="flex items-center gap-1.5">
            Built with <Heart size={12} className="fill-accent-pink text-accent-pink" /> using Next.js & Tailwind CSS
          </span>
        </p>
      </div>
    </footer>
  );
}
