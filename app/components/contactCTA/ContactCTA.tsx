"use client";

import Link from "next/link";
import { ArrowUpRight, Linkedin, Mail, Phone } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { PROFILE } from "@/utilities/portfolio.constant";

const dots = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  left: `${(index * 29) % 100}%`,
  top: `${(index * 41) % 100}%`,
}));

export default function ContactCTA() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="premium-contact" className="premium-section min-h-svh">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,hsl(var(--clr_text_primary_yellow)/0.14),transparent_28rem),linear-gradient(180deg,hsl(var(--clr_bg_footer)/0.4),hsl(var(--clr_bg_secondary)))]" />
      {dots.map((dot) => (
        <motion.span
          key={dot.id}
          className="absolute h-1 w-1 rounded-full bg-clr_text_neutral_light/35"
          style={{ left: dot.left, top: dot.top }}
          animate={reduceMotion ? undefined : { opacity: [0.2, 0.65, 0.2] }}
          transition={{ duration: 3 + (dot.id % 4), repeat: Infinity, delay: dot.id * 0.06 }}
        />
      ))}
      <div className="premium-container relative z-10 flex min-h-[72svh] flex-col justify-end">
        <p className="premium-eyebrow">Contact</p>
        <h2 className="mt-7 max-w-6xl text-[clamp(4rem,10vw,10.5rem)] font-black uppercase leading-[0.83]">
          Let&apos;s build something people remember.
        </h2>

        <div className="mt-12 grid gap-4 md:grid-cols-[1.1fr_0.9fr_0.9fr_auto] md:items-stretch">
          <Link href={`mailto:${PROFILE.email}`} className="premium-card rounded-2xl p-5 transition hover:border-clr_text_primary_yellow/50">
            <Mail className="text-clr_text_primary_yellow" />
            <p className="premium-muted mt-5 text-sm uppercase tracking-[0.18em]">Email</p>
            <p className="mt-2 break-words text-xl font-bold">{PROFILE.email}</p>
          </Link>
          <Link href={`tel:${PROFILE.phone.replace(/\s/g, "")}`} className="premium-card rounded-2xl p-5 transition hover:border-clr_text_primary_yellow/50">
            <Phone className="text-clr_text_primary_yellow" />
            <p className="premium-muted mt-5 text-sm uppercase tracking-[0.18em]">Phone</p>
            <p className="mt-2 text-xl font-bold">{PROFILE.phone}</p>
          </Link>
          <Link href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="premium-card rounded-2xl p-5 transition hover:border-clr_text_primary_yellow/50">
            <Linkedin className="text-clr_text_primary_yellow" />
            <p className="premium-muted mt-5 text-sm uppercase tracking-[0.18em]">LinkedIn</p>
            <p className="mt-2 text-xl font-bold">linkedin.com/in/Amit-roy</p>
          </Link>
          <Link href={`mailto:${PROFILE.email}`} className="premium-button premium-button-primary h-full min-h-24 self-stretch rounded-2xl px-7">
            Start a Project
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
