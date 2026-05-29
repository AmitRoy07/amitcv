"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { PREMIUM_PROJECTS, type PremiumProject } from "@/utilities/portfolio.constant";

function ProjectPanel({ project, index }: { project: PremiumProject; index: number }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className="group grid gap-6 border-t border-clr_text_neutral_light/10 py-8 last:border-b lg:grid-cols-[0.18fr_0.8fr_0.75fr] lg:gap-10 lg:py-12"
      initial={reduceMotion ? false : { opacity: 0, y: 36 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.28 }}
      transition={{ duration: 0.55, delay: index * 0.04 }}
    >
      <p className="font-mono text-sm text-clr_text_primary_yellow">{project.number}</p>
      <div>
        <h3 className="text-[clamp(2.5rem,6vw,6rem)] font-black uppercase leading-[0.88] transition group-hover:text-clr_text_primary_yellow">
          {project.name}
        </h3>
        <p className="premium-muted mt-5 max-w-2xl text-lg leading-8">{project.description}</p>
        <p className="mt-6 max-w-2xl text-sm leading-7 text-clr_text_neutral">
          <span className="text-clr_text_primary">Role:</span> {project.role}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-clr_text_neutral_light/10 px-3 py-1 text-xs text-clr_text_neutral_light/80"
            >
              {tech}
            </span>
          ))}
        </div>
        <button type="button" className="premium-button premium-button-secondary mt-7">
          View Project
          <ArrowUpRight size={16} />
        </button>
      </div>
      <div
        className="premium-card relative min-h-[18rem] overflow-hidden rounded-[1.2rem] lg:min-h-[24rem]"
        style={{
          background:
            `radial-gradient(circle at 30% 24%, color-mix(in srgb, ${project.accent} 32%, transparent), transparent 32%), ` +
            `linear-gradient(135deg, hsl(var(--clr_bg_card)), hsl(var(--clr_bg_footer))), ` +
            `url(${project.poster}) center / cover`,
        }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,hsl(var(--clr_bg_secondary)/0.78))]" />
        <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-clr_text_neutral_light/70">
            Visual placeholder
          </p>
          <div
            className="h-16 w-16 rounded-full opacity-80 blur-xl transition group-hover:scale-125"
            style={{ backgroundColor: project.accent }}
          />
        </div>
      </div>
    </motion.article>
  );
}

export default function SelectedWork() {
  return (
    <section id="premium-work" className="premium-section">
      <div className="premium-container">
        <div className="mb-14 grid gap-6 lg:grid-cols-[0.6fr_1fr]">
          <p className="premium-eyebrow">Selected Work</p>
          <h2 className="max-w-4xl text-[clamp(3rem,7vw,7.2rem)] font-black uppercase leading-[0.9]">
            Product interfaces with structure, motion, and polish.
          </h2>
        </div>
        <div>
          {PREMIUM_PROJECTS.map((project, index) => (
            <ProjectPanel key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
