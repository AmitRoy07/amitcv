"use client";

import { motion, useReducedMotion } from "motion/react";
import { EXPERIENCE_STATS } from "@/utilities/portfolio.constant";
import ScrollSvgPath from "@/components/ui/ScrollSvgPath";
import SectionDivider from "@/components/ui/SectionDivider";
import TwoToneIcon from "@/components/ui/TwoToneIcon";

export default function ExperienceStudio() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="experience" className="studio-section bg-clr_bg_footer/55">
      <SectionDivider index="05" label="Experience" variant="coordinate-grid" className="-mt-20 mb-20" />
      <ScrollSvgPath variant="zigzag" className="absolute left-4 top-32 hidden h-[60%] w-28 lg:block" opacity={0.26} />
      <div className="studio-container grid gap-12 lg:grid-cols-[0.8fr_1fr]">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <p className="studio-label">Experience</p>
          <h2 className="mt-6 text-[clamp(3rem,7vw,7.5rem)] font-black uppercase leading-[0.88]">
            5.5 years turning designs into scalable frontend systems.
          </h2>
        </div>

        <div>
          <div className="grid grid-cols-2 border-t border-clr_text_neutral_light/12">
            {EXPERIENCE_STATS.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="border-b border-clr_text_neutral_light/12 p-5 md:p-8"
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: index * 0.05 }}
              >
                <p className="text-[clamp(2.8rem,7vw,6rem)] font-black leading-none text-clr_text_primary_yellow">
                  {stat.value}
                </p>
                <p className="studio-muted mt-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em]">
                  <TwoToneIcon name={stat.label.includes("Years") ? "performance" : stat.label.includes("Builds") ? "architecture" : "code"} size={18} animated />
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.article
            className="studio-surface mt-10 rounded-[1.1rem] p-7 md:p-10"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
          >
            <p className="studio-label">Dec 2020 - Present</p>
            <h3 className="mt-5 text-[clamp(2rem,4vw,4rem)] font-black uppercase leading-[0.92]">
              UI/UX Designer & Frontend Developer Lead
            </h3>
            <p className="mt-3 text-clr_text_primary_yellow">SentientGeeks, Kolkata</p>
            <p className="studio-muted mt-7 max-w-3xl text-lg leading-8">
              Leading UI/UX work, frontend architecture, responsive implementation, design system
              consistency, client collaboration, and team coordination.
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
