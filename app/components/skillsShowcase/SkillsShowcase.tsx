"use client";

import { motion, useReducedMotion } from "motion/react";
import { SKILL_GROUPS } from "@/utilities/portfolio.constant";

export default function SkillsShowcase() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="premium-skills" className="premium-section">
      <div className="premium-container">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="premium-eyebrow">Skills</p>
            <h2 className="mt-5 max-w-4xl text-[clamp(3rem,7vw,7rem)] font-black uppercase leading-[0.9]">
              Tools arranged for real product work.
            </h2>
          </div>
          <p className="premium-muted max-w-md text-base leading-7">
            A practical stack across design, architecture, implementation, motion, and CMS-driven delivery.
          </p>
        </div>

        <div className="space-y-4">
          {SKILL_GROUPS.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              className="premium-card grid gap-5 rounded-[1.2rem] p-5 md:grid-cols-[0.25fr_1fr]"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: groupIndex * 0.05 }}
            >
              <p className="font-mono text-sm uppercase tracking-[0.24em] text-clr_text_primary_yellow">
                {group.title}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    className="rounded-full border border-clr_text_neutral_light/10 bg-clr_bg_secondary/26 px-4 py-2 text-sm text-clr_text_neutral_light transition hover:border-clr_text_primary_yellow/50 hover:text-clr_text_primary_yellow"
                    whileHover={reduceMotion ? undefined : { y: -2 }}
                    transition={{ delay: index * 0.01 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
