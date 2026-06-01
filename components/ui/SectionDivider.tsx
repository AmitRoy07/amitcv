"use client";

import ScrollSvgPath from "@/components/ui/ScrollSvgPath";
import { cn } from "@/lib/utils";

type SectionDividerProps = {
  variant?: "line-draw" | "coordinate-grid" | "bracket-label" | "ticker-line" | "wave-path";
  label: string;
  index: string;
  className?: string;
};

export default function SectionDivider({
  variant = "line-draw",
  label,
  index,
  className,
}: SectionDividerProps) {
  const pathVariant = variant === "wave-path" ? "curved" : variant === "ticker-line" ? "underline" : "zigzag";

  return (
    <div className={cn("studio-container relative py-8", className)}>
      <div className="flex items-center justify-between gap-4 border-y border-clr_text_neutral_light/12 py-4">
        <p className="studio-label">
          {index} / {label}
        </p>
        <p className="hidden font-mono text-xs uppercase tracking-[0.24em] text-clr_text_neutral_light/45 md:block">
          Frontend craft meets visual direction
        </p>
      </div>
      {variant === "coordinate-grid" ? (
        <div className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-24 -translate-y-1/2 bg-[linear-gradient(90deg,var(--line)_1px,transparent_1px),linear-gradient(var(--line)_1px,transparent_1px)] bg-[length:36px_36px] opacity-30 md:block" />
      ) : null}
      {variant === "bracket-label" ? (
        <div className="pointer-events-none absolute right-0 top-3 hidden h-16 w-16 border-r border-t border-clr_text_primary_yellow/50 md:block" />
      ) : null}
      <ScrollSvgPath
        variant={pathVariant}
        className="absolute bottom-0 left-0 hidden h-12 w-full md:block"
        opacity={0.34}
        strokeWidth={1}
      />
    </div>
  );
}
