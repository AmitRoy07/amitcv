"use client";

import { cn } from "@/lib/utils";

type MotionShapeProps = {
  variant?: "circle" | "pill" | "square" | "diamond" | "ring" | "plus" | "arrow" | "grid-dot" | "bracket" | "cursor-mark";
  animation?: "float" | "rotate" | "pulse" | "orbit" | "shimmer" | "drift";
  size?: "sm" | "md" | "lg";
  className?: string;
};

const animationClasses = {
  float: "motion-float",
  rotate: "motion-rotate",
  pulse: "motion-pulse",
  orbit: "motion-orbit",
  shimmer: "motion-shimmer",
  drift: "motion-drift",
};

const sizeClasses = {
  sm: "motion-shape-sm",
  md: "",
  lg: "motion-shape-lg",
};

export default function MotionShape({
  variant = "circle",
  animation = "float",
  size = "md",
  className,
}: MotionShapeProps) {
  const baseClass = cn("motion-shape", animationClasses[animation], sizeClasses[size], className);

  if (variant === "plus") {
    return (
      <span aria-hidden="true" className={baseClass}>
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[var(--shape-accent)]" />
      </span>
    );
  }

  if (variant === "arrow") {
    return (
      <span aria-hidden="true" className={baseClass}>
        <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
        <span className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 border-r border-t border-[var(--shape-accent)]" />
      </span>
    );
  }

  if (variant === "bracket") {
    return (
      <span aria-hidden="true" className={baseClass}>
        <span className="absolute inset-y-0 left-0 w-1/2 border-y border-l border-current" />
        <span className="absolute inset-y-0 right-0 w-1/2 border-y border-r border-[var(--shape-accent)]" />
      </span>
    );
  }

  if (variant === "cursor-mark") {
    return (
      <span aria-hidden="true" className={baseClass}>
        <span className="absolute left-0 top-0 h-full w-full [clip-path:polygon(0_0,100%_42%,52%_52%,42%_100%)] bg-current" />
        <span className="absolute bottom-1 right-1 h-2 w-2 rounded-full bg-[var(--shape-accent)]" />
      </span>
    );
  }

  if (variant === "grid-dot") {
    return (
      <span
        aria-hidden="true"
        className={cn(baseClass, "bg-[radial-gradient(circle,var(--shape-accent)_1px,transparent_1px)] bg-[length:8px_8px]")}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        baseClass,
        variant === "circle" && "rounded-full bg-current",
        variant === "pill" && "h-[calc(var(--shape-size)*0.42)] rounded-full bg-current",
        variant === "square" && "bg-current",
        variant === "diamond" && "rotate-45 bg-current",
        variant === "ring" && "rounded-full border border-current after:absolute after:inset-1/4 after:rounded-full after:border after:border-[var(--shape-accent)]"
      )}
    />
  );
}
