"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { PREMIUM_PROJECTS, type PremiumProject } from "@/utilities/portfolio.constant";
import MotionShape from "@/components/ui/MotionShape";
import ScrollSvgPath from "@/components/ui/ScrollSvgPath";
import SectionDivider from "@/components/ui/SectionDivider";
import TwoToneIcon, { getIconName } from "@/components/ui/TwoToneIcon";

function ProjectPreview({ project }: { project: PremiumProject }) {
  return (
    <div
      className="studio-surface pointer-events-none absolute right-0 top-1/2 hidden h-[26rem] w-[28rem] -translate-y-1/2 overflow-hidden rounded-[1rem] lg:block"
      style={{
        background:
          `radial-gradient(circle at 30% 20%, color-mix(in srgb, ${project.accent} 34%, transparent), transparent 32%), ` +
          `linear-gradient(135deg, hsl(var(--clr_bg_card)), hsl(var(--clr_bg_footer))), ` +
          `url(${project.poster}) center / cover`,
      }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,hsl(var(--clr_bg_secondary)/0.82))]" />
      <MotionShape variant="ring" animation="rotate" className="right-8 top-8" />
      <MotionShape variant="grid-dot" animation="pulse" className="bottom-16 right-16" size="lg" />
      <div className="absolute bottom-5 left-5 font-mono text-xs uppercase tracking-[0.22em] text-clr_text_neutral_light/70">
        Preview / {project.number}
      </div>
    </div>
  );
}

export default function ProjectIndex() {
  const [active, setActive] = useState(PREMIUM_PROJECTS[0]);
  const reduceMotion = useReducedMotion();

  return (
    <section id="work" className="studio-section">
      <SectionDivider index="02" label="Selected Work" variant="ticker-line" className="-mt-20 mb-20" />
      <div className="studio-container">
        <div className="mb-16 grid gap-6 lg:grid-cols-[0.3fr_1fr]">
          <p className="studio-label">Selected Work</p>
          <h2 className="max-w-5xl text-[clamp(3.4rem,8vw,8.4rem)] font-black uppercase leading-[0.88]">
            Project index for digital products with edge.
          </h2>
        </div>

        <div className="relative">
          <ScrollSvgPath variant="vertical" className="absolute left-0 top-0 hidden h-full w-16 md:block" opacity={0.28} />
          <ProjectPreview project={active} />
          <div className="relative z-10 pl-0 md:pl-16 lg:max-w-[72%]">
            {PREMIUM_PROJECTS.map((project, index) => (
              <motion.article
                key={project.id}
                onMouseEnter={() => setActive(project)}
                className="group border-t border-clr_text_neutral_light/12 py-8 last:border-b md:py-10"
                initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.04 }}
              >
                <div className="grid gap-5 md:grid-cols-[0.18fr_1fr_auto] md:items-start">
                  <p className="text-[clamp(3rem,8vw,8rem)] font-black leading-none text-clr_text_primary_yellow/75">
                    {project.number}
                  </p>
                  <div>
                    <h3 className="text-[clamp(2.8rem,7vw,7rem)] font-black uppercase leading-[0.86] transition group-hover:translate-x-3 group-hover:text-clr_text_primary_yellow">
                      {project.name}
                    </h3>
                    <p className="studio-muted mt-4 max-w-3xl text-lg leading-8">{project.description}</p>
                    <p className="mt-4 max-w-3xl text-sm leading-7 text-clr_text_neutral">
                      <span className="text-clr_text_primary">Role:</span> {project.role}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-clr_text_neutral_light/75">
                          <TwoToneIcon name={getIconName(tech)} size={18} animated />
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button type="button" className="studio-button self-start">
                    View Project
                    <TwoToneIcon name="arrow" size={18} animated />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
