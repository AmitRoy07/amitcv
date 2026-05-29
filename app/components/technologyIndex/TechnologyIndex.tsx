"use client";

import { motion, useReducedMotion } from "motion/react";
import { SKILL_GROUPS } from "@/utilities/portfolio.constant";

const marqueeSkills = SKILL_GROUPS.flatMap((group) => group.skills);

export default function TechnologyIndex() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="technologies" className="studio-section border-y studio-line bg-clr_bg_footer/45">
      <div className="studio-container">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="studio-label">Technology Index</p>
            <h2 className="mt-5 text-[clamp(3rem,8vw,8rem)] font-black uppercase leading-[0.86]">
              Tools for design-led engineering.
            </h2>
          </div>
          <p className="studio-muted max-w-md text-lg leading-8">
            A compact stack across design, frontend architecture, motion, CMS, and application UI.
          </p>
        </div>

        <div className="overflow-hidden border-y border-clr_text_neutral_light/12 py-5">
          <motion.div
            className="flex w-max gap-8 font-mono text-xs uppercase tracking-[0.24em] text-clr_text_primary_yellow"
            animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          >
            {[...marqueeSkills, ...marqueeSkills].map((skill, index) => (
              <span key={`${skill}-${index}`}>{skill}</span>
            ))}
          </motion.div>
        </div>

        <div className="mt-10 divide-y divide-clr_text_neutral_light/12 border-y border-clr_text_neutral_light/12">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title} className="grid gap-5 py-6 md:grid-cols-[0.25fr_1fr]">
              <p className="font-mono text-sm uppercase tracking-[0.24em] text-clr_text_primary_yellow">{group.title}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="text-[clamp(1.4rem,3vw,2.5rem)] font-bold uppercase text-clr_text_primary">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
