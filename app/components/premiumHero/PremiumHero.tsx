"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, Download, Mail } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { PREMIUM_PROFILE, PROFILE } from "@/utilities/portfolio.constant";

export default function PremiumHero() {
  const reduceMotion = useReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 62, y: 28 });

  return (
    <section
      id="premium-home"
      className="premium-section min-h-svh pt-32"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setSpotlight({
          x: ((event.clientX - rect.left) / rect.width) * 100,
          y: ((event.clientY - rect.top) / rect.height) * 100,
        });
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at ${spotlight.x}% ${spotlight.y}%, hsl(var(--clr_text_primary_yellow) / 0.13), transparent 24rem)`,
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent,hsl(var(--clr_bg_footer)/0.78))]" />

      <div className="premium-container relative z-10 grid min-h-[76svh] items-end gap-12 lg:grid-cols-[1.06fr_0.94fr]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 32 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="premium-eyebrow">Amit Roy / UI UX and Frontend</p>
          <h1 className="mt-7 max-w-5xl text-[clamp(4rem,9vw,9.6rem)] font-black uppercase leading-[0.84] tracking-normal">
            {PREMIUM_PROFILE.headline}
          </h1>
          <p className="premium-muted mt-8 max-w-2xl text-lg leading-8 md:text-2xl">
            {PREMIUM_PROFILE.supportingText}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {PREMIUM_PROFILE.roleChips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-clr_text_neutral_light/12 bg-clr_bg_card/42 px-4 py-2 text-sm text-clr_text_neutral_light"
              >
                {chip}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="#premium-work" className="premium-button premium-button-primary">
              View Work
              <ArrowDownRight size={16} />
            </Link>
            <Link href={`mailto:${PROFILE.email}`} className="premium-button premium-button-secondary">
              Contact Me
              <Mail size={16} />
            </Link>
            <Link href={PROFILE.cvPath} className="premium-button premium-button-secondary">
              Download CV
              <Download size={16} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-[34rem] lg:ml-auto"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 24 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute -inset-8 rounded-[2rem] bg-[radial-gradient(circle_at_55%_35%,hsl(var(--clr_text_primary_yellow)/0.2),transparent_36%),radial-gradient(circle_at_20%_80%,hsl(var(--clr_text_info)/0.16),transparent_34%)] blur-2xl" />
          <div className="premium-card relative aspect-[0.82] overflow-hidden rounded-[1.35rem]">
            <Image
              src={PROFILE.profileImage}
              alt="Amit Roy"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 38vw"
              className="object-cover object-center grayscale-[0.08] contrast-110"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,hsl(var(--clr_bg_secondary)/0.82))]" />
            <div className="absolute left-5 right-5 top-5 flex justify-between gap-4">
              <span className="rounded-full bg-clr_bg_secondary/45 px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-clr_text_primary_yellow backdrop-blur-xl">
                5.5 years
              </span>
              <span className="rounded-full bg-clr_bg_secondary/45 px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-clr_text_neutral_light backdrop-blur-xl">
                Kolkata
              </span>
            </div>
            <div className="absolute bottom-5 left-5 right-5">
              <div className="premium-card rounded-2xl p-5">
                <p className="premium-eyebrow text-[0.64rem]">Currently</p>
                <p className="mt-2 text-lg font-semibold leading-7">{PROFILE.currentPosition}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
