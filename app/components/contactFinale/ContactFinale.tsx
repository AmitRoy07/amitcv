"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Mail, Phone, Linkedin, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/utilities/portfolio.constant";

const sparks = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  left: `${(index * 31) % 100}%`,
  top: `${(index * 47) % 100}%`,
}));

export default function ContactFinale() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="contact" className="cinematic-section cinematic-bg-primary relative isolate min-h-svh overflow-hidden px-5 py-32 text-clr_text_primary md:px-8">
      <div className="cinematic-grain" />
      <div className="cinematic-ambient" />
      {sparks.map((spark) => (
        <motion.span
          key={spark.id}
          className="cinematic-token-glow absolute h-1 w-1 rounded-full bg-clr_text_primary_yellow/75"
          style={{ left: spark.left, top: spark.top }}
          animate={
            reduceMotion
              ? undefined
              : {
                  y: [-8, 18, -8],
                  opacity: [0.2, 1, 0.2],
                }
          }
          transition={{
            duration: 3 + (spark.id % 6),
            repeat: Infinity,
            ease: "easeInOut",
            delay: spark.id * 0.07,
          }}
        />
      ))}

      <div className="relative z-10 mx-auto flex min-h-[70svh] max-w-7xl flex-col justify-end">
        <p className="cinematic-kicker">
          Contact Finale
        </p>
        <h2 className="mt-8 max-w-6xl text-[clamp(4rem,10vw,11rem)] font-black uppercase leading-[0.82]">
          Let&apos;s build something people remember.
        </h2>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          <Link
            href={`mailto:${PROFILE.email}`}
            className="cinematic-panel cursor-interact group rounded-3xl p-6 transition hover:border-clr_text_primary_yellow/60"
          >
            <Mail className="text-clr_text_primary_yellow" />
            <p className="cinematic-muted mt-5 text-sm uppercase tracking-[0.22em]">Email</p>
            <p className="mt-2 break-words text-xl font-bold">{PROFILE.email}</p>
          </Link>
          <Link
            href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}
            className="cinematic-panel cursor-interact group rounded-3xl p-6 transition hover:border-clr_text_primary_yellow/60"
          >
            <Phone className="text-clr_text_primary_yellow" />
            <p className="cinematic-muted mt-5 text-sm uppercase tracking-[0.22em]">Phone</p>
            <p className="mt-2 text-xl font-bold">{PROFILE.phone}</p>
          </Link>
          <Link
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="cinematic-panel cursor-interact group rounded-3xl p-6 transition hover:border-clr_text_primary_yellow/60"
          >
            <Linkedin className="text-clr_text_primary_yellow" />
            <p className="cinematic-muted mt-5 text-sm uppercase tracking-[0.22em]">LinkedIn</p>
            <p className="mt-2 flex items-center gap-2 text-xl font-bold">
              linkedin.com/in/Amit-roy
              <ArrowUpRight size={18} className="transition group-hover:-translate-y-1 group-hover:translate-x-1" />
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}
