"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowDown, Download, Mail } from "lucide-react";
import { CINEMATIC_ASSETS, PROFILE } from "@/utilities/portfolio.constant";
import { cn } from "@/lib/utils";

const particles = Array.from({ length: 38 }, (_, index) => ({
  id: index,
  left: `${(index * 23) % 100}%`,
  top: `${(index * 37) % 100}%`,
  delay: (index % 8) * 0.22,
  size: 2 + (index % 4),
}));

export default function CinematicHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 90]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -48]);
  const lightScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="cinematic-section cinematic-bg-primary relative isolate flex min-h-[110svh] items-center overflow-hidden px-5 pb-20 pt-32 text-clr_text_primary md:px-8"
    >
      <div className="cinematic-grain" />
      <div className="cinematic-ambient" />
      <motion.div
        className="absolute left-1/2 top-1/2 h-[62rem] w-[62rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,hsl(var(--clr_text_info)/0.2),hsl(var(--clr_text_primary_yellow)/0.1)_34%,transparent_66%)] blur-2xl"
        style={{ scale: lightScale }}
      />

      <div className="absolute inset-0 opacity-70">
        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            className="cinematic-token-glow absolute rounded-full bg-clr_text_primary_yellow/70"
            style={{
              left: particle.left,
              top: particle.top,
              height: particle.size,
              width: particle.size,
            }}
            animate={
              reduceMotion
                ? undefined
                : {
                    y: [-12, 16, -12],
                    opacity: [0.25, 0.9, 0.25],
                  }
            }
            transition={{
              duration: 4 + (particle.id % 7),
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div style={{ y: copyY }} className="max-w-4xl">
          <p className="cinematic-kicker mb-6">
            UI/UX Designer · Frontend Developer Lead
          </p>
          <h1 className="max-w-5xl text-[clamp(3.6rem,8vw,8.6rem)] font-black uppercase leading-[0.86] tracking-normal">
            I design and build cinematic interfaces for the modern web.
          </h1>
          <p className="cinematic-copy mt-8 max-w-2xl text-lg leading-8 md:text-2xl">
            {PROFILE.roleLine}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="#work"
              className="cinematic-cta-primary cursor-interact group inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] transition"
            >
              Explore Work
              <ArrowDown size={16} className="transition group-hover:translate-y-1" />
            </Link>
            <Link
              href={PROFILE.cvPath}
              className="cinematic-cta-secondary cursor-interact inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] transition"
            >
              <Download size={16} />
              Download CV
            </Link>
            <Link
              href={`mailto:${PROFILE.email}`}
              className="cinematic-cta-secondary cursor-interact inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] transition"
            >
              <Mail size={16} />
              Contact Me
            </Link>
          </div>
        </motion.div>

        <motion.div style={{ y: imageY }} className="relative mx-auto w-full max-w-[34rem]">
          <div className="absolute -inset-10 rounded-[3rem] bg-[conic-gradient(from_130deg,hsl(var(--clr_text_info)/0.28),hsl(var(--clr_bg_neutral_dark)/0.12),hsl(var(--clr_text_primary_yellow)/0.28),hsl(var(--clr_text_info)/0.28))] blur-3xl" />
          <div className="cinematic-panel relative aspect-[0.78] overflow-hidden rounded-[2rem]">
            <Image
              src={PROFILE.profileImage}
              alt="Amit Roy portrait"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 38vw"
              className="object-cover object-center grayscale-[0.15] contrast-125"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_42%,hsl(var(--clr_bg_secondary)/0.88)),radial-gradient(circle_at_70%_22%,hsl(var(--clr_text_primary_yellow)/0.16),transparent_28%)]" />
            <div className="cinematic-panel absolute inset-x-6 bottom-6 rounded-2xl p-5">
              <p className="cinematic-kicker text-[0.68rem]">
                Current Position
              </p>
              <p className="mt-2 text-lg font-semibold leading-7">
                {PROFILE.currentPosition}
              </p>
            </div>
          </div>
          <div
            className={cn(
              "cinematic-panel absolute -right-8 top-16 hidden w-48 rounded-2xl p-4 md:block"
            )}
          >
            <p className="cinematic-muted font-mono text-[0.65rem] uppercase tracking-[0.28em]">
              Experience
            </p>
            <p className="mt-2 text-4xl font-black text-clr_text_primary_yellow">
              {PROFILE.experience}
            </p>
          </div>
        </motion.div>
      </div>

      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.08]"
        style={{ backgroundImage: `url(${CINEMATIC_ASSETS.heroDepthBg})` }}
      />
    </section>
  );
}
