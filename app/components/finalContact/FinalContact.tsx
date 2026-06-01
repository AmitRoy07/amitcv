"use client";

import Link from "next/link";
import { PROFILE } from "@/utilities/portfolio.constant";
import MotionShape from "@/components/ui/MotionShape";
import ScrollSvgPath from "@/components/ui/ScrollSvgPath";
import SectionDivider from "@/components/ui/SectionDivider";
import TwoToneIcon from "@/components/ui/TwoToneIcon";
import { cn } from "@/lib/utils";

type FinalContactProps = {
  compact?: boolean;
};

export default function FinalContact({ compact = false }: FinalContactProps) {
  return (
    <section id="contact" className={cn("studio-section bg-clr_bg_secondary", compact ? "min-h-[82svh]" : "min-h-svh")}>
      <SectionDivider
        index="09"
        label="Contact"
        variant="ticker-line"
        className={compact ? "-mt-12 mb-12" : "-mt-20 mb-20"}
      />
      <div className="studio-noise" />
      <ScrollSvgPath variant="underline" className="absolute bottom-[22%] left-1/2 h-28 w-[70vw] -translate-x-1/2" opacity={0.26} />
      <MotionShape variant="ring" animation="rotate" className="right-[12vw] top-[20%]" size="lg" />
      <MotionShape variant="arrow" animation="drift" className="left-[8vw] bottom-[18%]" />
      <div className={cn("studio-container relative z-10 flex flex-col justify-end", compact ? "min-h-[56svh]" : "min-h-[76svh]")}>
        <p className="studio-label">Contact</p>
        <h2
          className={cn(
            "mt-7 font-black uppercase",
            compact
              ? "text-[clamp(2.8rem,7vw,7rem)] leading-[0.9]"
              : "text-[clamp(4.5rem,13vw,15rem)] leading-[0.78]"
          )}
        >
          Let&apos;s build
          <br />
          something
          <br />
          people remember.
        </h2>
        <div className="mt-12 grid gap-4 border-t border-clr_text_neutral_light/12 pt-8 md:grid-cols-[1fr_0.75fr_0.75fr_auto] md:items-center">
          <Link
            href={`mailto:${PROFILE.email}`}
            className={cn("font-black transition hover:text-clr_text_primary_yellow", compact ? "text-xl" : "text-2xl")}
          >
            <TwoToneIcon name="email" size={24} animated className="mb-3" />
            {PROFILE.email}
          </Link>
          <Link
            href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}
            className={cn("studio-muted transition hover:text-clr_text_primary_yellow", compact ? "text-base" : "text-xl")}
          >
            <TwoToneIcon name="phone" size={24} animated className="mb-3" />
            {PROFILE.phone}
          </Link>
          <Link
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className={cn("studio-muted transition hover:text-clr_text_primary_yellow", compact ? "text-base" : "text-xl")}
          >
            <TwoToneIcon name="linkedin" size={24} animated className="mb-3" />
            linkedin.com/in/Amit-roy
          </Link>
          <Link href={`mailto:${PROFILE.email}`} className="studio-button">
            Start a Project
            <TwoToneIcon name="arrow" size={18} animated />
          </Link>
        </div>
      </div>
    </section>
  );
}
