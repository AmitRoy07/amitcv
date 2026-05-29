"use client";

import { motion, useReducedMotion } from "motion/react";
import { EXPERIENCE_STATS, PREMIUM_PROFILE } from "@/utilities/portfolio.constant";

export default function AboutExperience() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="premium-about" className="premium-section bg-clr_bg_footer/70">
      <div className="premium-container grid gap-12 lg:grid-cols-[1fr_0.82fr]">
        <div>
          <p className="premium-eyebrow">About / Experience</p>
          <h2 className="mt-6 max-w-5xl text-[clamp(3rem,7vw,7rem)] font-black uppercase leading-[0.9]">
            Designing interfaces that move, scale, and feel intentional.
          </h2>
          <p className="premium-muted mt-8 max-w-3xl text-lg leading-8 md:text-xl">
            {PREMIUM_PROFILE.bio}
          </p>

          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {EXPERIENCE_STATS.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="premium-card rounded-2xl p-5"
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: index * 0.05 }}
              >
                <p className="text-3xl font-black text-clr_text_primary_yellow">{stat.value}</p>
                <p className="premium-muted mt-2 text-sm leading-5">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.aside
          className="premium-card h-fit rounded-[1.4rem] p-7 lg:sticky lg:top-24"
          initial={reduceMotion ? false : { opacity: 0, x: 24 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
        >
          <p className="premium-eyebrow">Dec 2020 - Present</p>
          <h3 className="mt-6 text-3xl font-black uppercase leading-tight">
            UI/UX Designer & Frontend Developer Lead
          </h3>
          <p className="mt-3 text-clr_text_primary_yellow">SentientGeeks, Kolkata</p>
          <p className="premium-muted mt-7 text-base leading-8">
            Leading UI/UX work, frontend architecture, responsive implementation,
            design system consistency, client collaboration, and team coordination.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {PREMIUM_PROFILE.strengths.map((strength) => (
              <span
                key={strength}
                className="rounded-full bg-clr_bg_secondary/38 px-3 py-1 text-xs text-clr_text_neutral_light/76"
              >
                {strength}
              </span>
            ))}
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
