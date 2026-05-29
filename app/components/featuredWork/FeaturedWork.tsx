"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { FEATURED_PROJECTS, type PortfolioProject } from "@/utilities/portfolio.constant";
import { useSound } from "@/app/components/soundController/SoundController";
import { cn } from "@/lib/utils";

function ProjectPoster({ project }: { project: PortfolioProject }) {
  return (
    <div
      className="cinematic-panel relative min-h-[22rem] overflow-hidden rounded-2xl"
      style={{
        background:
          `linear-gradient(135deg, color-mix(in srgb, ${project.accent} 26%, transparent), hsl(var(--clr_bg_footer) / 0.42)), ` +
          `radial-gradient(circle at 24% 18%, color-mix(in srgb, ${project.accent} 34%, transparent), transparent 28%), ` +
          `url(${project.poster}) center / cover`,
      }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,hsl(var(--clr_bg_secondary)/0.84))]" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <p className="cinematic-muted font-mono text-xs uppercase tracking-[0.32em]">
          AI poster slot
        </p>
        <h3 className="mt-2 text-4xl font-black uppercase">{project.name}</h3>
      </div>
    </div>
  );
}

export default function FeaturedWork() {
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const reduceMotion = useReducedMotion();
  const { playClick } = useSound();

  const openProject = (project: PortfolioProject) => {
    playClick();
    setActiveProject(project);
  };

  return (
    <section id="work" className="cinematic-section cinematic-bg-primary relative overflow-hidden px-5 py-28 text-clr_text_primary md:px-8">
      <div className="cinematic-grain" />
      <div className="cinematic-ambient" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16 grid gap-8 lg:grid-cols-[0.7fr_1fr]">
          <p className="cinematic-kicker">
            Featured Work
          </p>
          <h2 className="text-[clamp(3rem,7vw,7rem)] font-black uppercase leading-[0.9]">
            Case studies staged like cinema.
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {FEATURED_PROJECTS.map((project, index) => (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => openProject(project)}
              className={cn(
                "cinematic-panel cursor-interact group relative overflow-hidden rounded-[1.5rem] p-4 text-left",
                "transition hover:-translate-y-1 hover:border-clr_text_primary_yellow/40"
              )}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: reduceMotion ? 0 : index * 0.05 }}
              whileHover={reduceMotion ? undefined : { y: -8 }}
            >
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-0 blur-3xl transition group-hover:opacity-70"
                style={{ backgroundColor: project.accent }}
              />
              <ProjectPoster project={project} />
              <div className="grid gap-5 px-2 py-6 md:grid-cols-[1fr_auto]">
                <div>
                  <p className="cinematic-muted font-mono text-xs uppercase tracking-[0.3em]">
                    {project.role}
                  </p>
                  <p className="cinematic-copy mt-4 max-w-xl text-base leading-7">
                    {project.contribution}
                  </p>
                </div>
                <div className="flex flex-wrap content-start gap-2 md:max-w-56 md:justify-end">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-clr_text_neutral_light/10 bg-clr_bg_secondary/20 px-3 py-1 text-xs text-clr_text_neutral_light/75"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeProject ? (
          <motion.div
            className="fixed inset-0 z-[130] flex items-center justify-center bg-clr_bg_secondary/80 p-5 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProject.name} project details`}
          >
            <motion.div
              className="cinematic-panel relative grid max-h-[88svh] w-full max-w-5xl overflow-auto rounded-[1.75rem] p-4 md:grid-cols-[0.9fr_1fr]"
              initial={{ y: 40, scale: 0.96 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 30, scale: 0.98 }}
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-clr_bg_secondary/70 text-clr_text_primary backdrop-blur transition hover:bg-clr_text_primary_yellow hover:text-clr_text_secondary"
              >
                <X size={18} />
              </button>
              <ProjectPoster project={activeProject} />
              <div className="p-6 md:p-9">
                <p className="cinematic-kicker">
                  Focused case panel
                </p>
                <h3 className="mt-5 text-[clamp(2.6rem,7vw,5.5rem)] font-black uppercase leading-[0.88]">
                  {activeProject.name}
                </h3>
                <p className="cinematic-copy mt-6 text-xl leading-8">
                  {activeProject.contribution}
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-clr_text_neutral_light/10 bg-clr_bg_card/40 px-4 py-2 text-sm text-clr_text_neutral_light/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  className="cinematic-cta-primary mt-10 inline-flex items-center gap-3 rounded-full px-5 py-3 text-sm font-bold uppercase tracking-[0.18em]"
                >
                  Project details placeholder
                  <ExternalLink size={16} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
