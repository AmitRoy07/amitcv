"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/utilities/portfolio.constant";

export default function FinalContact() {
  return (
    <section id="contact" className="studio-section min-h-svh bg-clr_bg_secondary">
      <div className="studio-noise" />
      <div className="studio-container relative z-10 flex min-h-[76svh] flex-col justify-end">
        <p className="studio-label">Contact</p>
        <h2 className="mt-7 text-[clamp(4.5rem,13vw,15rem)] font-black uppercase leading-[0.78]">
          Let&apos;s build
          <br />
          something
          <br />
          people remember.
        </h2>
        <div className="mt-12 grid gap-4 border-t border-clr_text_neutral_light/12 pt-8 md:grid-cols-[1fr_0.75fr_0.75fr_auto] md:items-center">
          <Link href={`mailto:${PROFILE.email}`} className="text-2xl font-black transition hover:text-clr_text_primary_yellow">
            {PROFILE.email}
          </Link>
          <Link href={`tel:${PROFILE.phone.replace(/\s/g, "")}`} className="studio-muted text-xl transition hover:text-clr_text_primary_yellow">
            {PROFILE.phone}
          </Link>
          <Link href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="studio-muted text-xl transition hover:text-clr_text_primary_yellow">
            linkedin.com/in/Amit-roy
          </Link>
          <Link href={`mailto:${PROFILE.email}`} className="studio-button">
            Start a Project
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
