"use client";

import { useMemo, useState, ComponentType } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Search, Layers, Target, ListChecks, Puzzle, Lightbulb, TrendingUp } from "lucide-react";
import { projects } from "@/data/resumeData";

export default function Projects() {
  const [query, setQuery] = useState("");
  const [activeTech, setActiveTech] = useState("All");

  const allTech = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.technologies.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set)];
  }, []);

  const filtered = projects.filter((p) => {
    const matchesQuery =
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase());
    const matchesTech = activeTech === "All" || p.technologies.includes(activeTech);
    return matchesQuery && matchesTech;
  });

  return (
    <section id="projects" className="section" aria-label="Projects">
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="section-label"
      >
        Projects
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-title"
      >
        Systems I've <span className="text-gradient">designed & shipped</span>
      </motion.h2>

      {/* Search + filter controls */}
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="glass flex items-center gap-2 rounded-full px-4 py-2.5 sm:max-w-xs">
          <Search size={16} className="text-light-200/60" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
            className="w-full bg-transparent text-sm text-light-100 placeholder:text-light-200/40 focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {allTech.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTech(t)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                activeTech === t
                  ? "bg-grad-primary text-white shadow-glow-blue"
                  : "glass text-light-200/80 hover:text-light-100"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.article
              key={project.title}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              whileHover={{ y: -6 }}
              className="glass flex flex-col overflow-hidden rounded-3xl"
            >
              {/* Image placeholder */}
              <div className="relative flex h-44 items-center justify-center bg-grad-primary/20">
                <div className="absolute inset-0 bg-grad-mesh opacity-20" />
                <Layers size={40} className="relative text-light-100/70" />
                <span className="absolute bottom-3 right-3 rounded-full bg-base-950/70 px-3 py-1 font-mono text-[10px] text-light-200/70">
                  Add project screenshot here
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold text-light-100">{project.title}</h3>
                <p className="mb-3 text-sm text-accent-blue">{project.tagline}</p>
                <p className="mb-4 text-sm leading-relaxed text-light-200/80">{project.description}</p>

                <div className="mb-4 space-y-3">
                  <Detail icon={Target} label="Problem Statement" text={project.problem} />
                  <div className="flex gap-2">
                    <ListChecks size={15} className="mt-0.5 shrink-0 text-accent-cyan" />
                    <div>
                      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-light-200/60">
                        Features
                      </p>
                      <ul className="list-inside list-disc space-y-0.5 text-sm text-light-200/80">
                        {project.features.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <Detail icon={Puzzle} label="Challenges" text={project.challenges} />
                  <Detail icon={Lightbulb} label="Solution" text={project.solution} />
                  <Detail icon={TrendingUp} label="Outcome" text={project.outcome} />
                </div>

                <div className="mb-5 mt-auto flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-accent-purple/30 bg-accent-purple/10 px-3 py-1 text-xs font-medium text-light-100"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-full glass px-4 py-2.5 text-sm font-medium text-light-100 transition hover:shadow-glow-purple"
                  >
                    <Github size={16} /> Code
                  </a>
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-grad-primary px-4 py-2.5 text-sm font-medium text-white shadow-glow-blue"
                    >
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  ) : (
                    <span className="flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm font-medium text-light-200/40">
                      Demo link — add here
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-sm text-light-200/60">
          No projects match your search. Try a different keyword or filter.
        </p>
      )}
    </section>
  );
}

function Detail({
  icon: Icon,
  label,
  text,
}: {
  icon: ComponentType<{ size?: number; className?: string }>;
  label: string;
  text: string;
}) {
  return (
    <div className="flex gap-2">
      <Icon size={15} className="mt-0.5 shrink-0 text-accent-cyan" />
      <div>
        <p className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-light-200/60">{label}</p>
        <p className="text-sm text-light-200/80">{text}</p>
      </div>
    </div>
  );
}
