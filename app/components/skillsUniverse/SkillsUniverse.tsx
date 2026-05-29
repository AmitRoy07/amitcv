"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { SKILL_NODES, type SkillNode } from "@/utilities/portfolio.constant";
import { cn } from "@/lib/utils";

const orbitStyles = [
  "h-[18rem] w-[18rem] md:h-[30rem] md:w-[30rem]",
  "h-[24rem] w-[24rem] md:h-[40rem] md:w-[40rem]",
  "h-[30rem] w-[30rem] md:h-[50rem] md:w-[50rem]",
];

export default function SkillsUniverse() {
  const [active, setActive] = useState<SkillNode>(SKILL_NODES[0]);
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" className="cinematic-section cinematic-bg-secondary relative overflow-hidden px-5 py-28 text-clr_text_primary md:px-8">
      <div className="cinematic-grain" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.86fr_1fr]">
        <div>
          <p className="cinematic-kicker">
            Skills Universe
          </p>
          <h2 className="mt-6 text-[clamp(3rem,7vw,7rem)] font-black uppercase leading-[0.9]">
            A constellation of tools, systems, and motion.
          </h2>
          <div className="cinematic-panel mt-10 rounded-3xl p-6">
            <p className="cinematic-kicker text-[0.68rem]">
              Active Signal
            </p>
            <h3 className="mt-4 text-4xl font-black">{active.name}</h3>
            <p className="cinematic-copy mt-4 text-lg leading-8">{active.description}</p>
            <p className="cinematic-muted mt-6 font-mono text-xs uppercase tracking-[0.28em]">
              Related projects
            </p>
            <p className="cinematic-copy mt-2">{active.projects.join(" - ")}</p>
          </div>
        </div>

        <div className="cinematic-panel relative min-h-[42rem] overflow-hidden rounded-[2rem]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--clr_text_info)/0.16),transparent_30%),radial-gradient(circle_at_65%_35%,hsl(var(--clr_text_primary_yellow)/0.12),transparent_28%)]" />
          <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-clr_text_primary_yellow shadow-[0_0_80px_hsl(var(--clr_text_primary_yellow)/0.36)]" />
          {orbitStyles.map((size) => (
            <div
              key={size}
              className={cn(
                "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-clr_text_neutral_light/10",
                size
              )}
            />
          ))}
          <div className="absolute inset-0">
            {SKILL_NODES.map((skill, skillIndex) => {
              const angle = (skillIndex / SKILL_NODES.length) * Math.PI * 2;
              const radius = 120 + skill.orbit * 72;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <motion.button
                  key={skill.name}
                  type="button"
                  onMouseEnter={() => setActive(skill)}
                  onFocus={() => setActive(skill)}
                  className={cn(
                    "cursor-interact absolute left-1/2 top-1/2 rounded-full border border-clr_text_neutral_light/15 bg-clr_bg_card/70",
                    "px-4 py-2 text-sm font-bold text-clr_text_primary shadow-[0_14px_45px_hsl(var(--clr_bg_secondary)/0.35)] backdrop-blur-xl",
                    active.name === skill.name && "border-clr_text_primary_yellow bg-clr_text_primary_yellow text-clr_text_secondary"
                  )}
                  initial={{ x, y, translateX: "-50%", translateY: "-50%" }}
                  animate={
                    reduceMotion
                      ? { x, y }
                      : {
                          x: [x, x + Math.sin(angle) * 18, x],
                          y: [y, y - Math.cos(angle) * 18, y],
                        }
                  }
                  transition={{
                    duration: 5 + skill.orbit,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: skillIndex * 0.08,
                  }}
                >
                  {skill.name}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
