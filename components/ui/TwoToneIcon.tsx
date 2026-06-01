"use client";

import { cn } from "@/lib/utils";

export type TwoToneIconName =
  | "react"
  | "nextjs"
  | "typescript"
  | "angular"
  | "svelte"
  | "tailwind"
  | "figma"
  | "framer"
  | "gsap"
  | "threejs"
  | "ui-design"
  | "code"
  | "motion"
  | "architecture"
  | "cms"
  | "performance"
  | "responsive"
  | "award"
  | "email"
  | "phone"
  | "linkedin"
  | "arrow";

type TwoToneIconProps = {
  name: TwoToneIconName;
  size?: number;
  className?: string;
  animated?: boolean;
  label?: string;
};

const iconAlias: Record<string, TwoToneIconName> = {
  "react": "react",
  "next.js": "nextjs",
  "nextjs": "nextjs",
  "typescript": "typescript",
  "javascript": "code",
  "angular": "angular",
  "svelte": "svelte",
  "tailwind css": "tailwind",
  "tailwind": "tailwind",
  "scss": "code",
  "scss/sass": "code",
  "sass": "code",
  "bootstrap": "responsive",
  "primeng": "ui-design",
  "material ui": "ui-design",
  "framer motion": "framer",
  "framer": "framer",
  "gsap": "gsap",
  "three.js": "threejs",
  "threejs": "threejs",
  "lenis": "motion",
  "figma": "figma",
  "adobe xd": "ui-design",
  "photoshop": "ui-design",
  "illustrator": "ui-design",
  "wordpress": "cms",
  "shopify": "cms",
  "strapi": "cms",
  "responsive ui": "responsive",
  "responsive": "responsive",
  "performance": "performance",
  "ui components": "ui-design",
  "reusable ui": "ui-design",
  "components": "architecture",
  "dashboard": "ui-design",
};

export function getIconName(label: string): TwoToneIconName {
  return iconAlias[label.trim().toLowerCase()] || "code";
}

export default function TwoToneIcon({
  name,
  size = 24,
  className,
  animated = false,
  label,
}: TwoToneIconProps) {
  const accessibility = label
    ? { role: "img", "aria-label": label }
    : { "aria-hidden": true };

  return (
    <svg
      {...accessibility}
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className={cn("two-tone-icon", animated && "two-tone-icon-animated", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {renderIcon(name)}
    </svg>
  );
}

function renderIcon(name: TwoToneIconName) {
  switch (name) {
    case "react":
      return (
        <>
          <circle cx="24" cy="24" r="3.5" data-accent fill="currentColor" stroke="none" />
          <ellipse cx="24" cy="24" rx="18" ry="7" />
          <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(60 24 24)" />
          <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(120 24 24)" data-accent />
        </>
      );
    case "nextjs":
      return (
        <>
          <circle cx="24" cy="24" r="17" />
          <path d="M17 32V16l15 18" data-accent />
          <path d="M31 16v16" />
        </>
      );
    case "typescript":
      return (
        <>
          <rect x="8" y="8" width="32" height="32" rx="4" />
          <path d="M15 18h14M22 18v17" />
          <path d="M31 33c2 2 7 1 7-2 0-5-7-3-7-8 0-3 4-4 7-2" data-accent />
        </>
      );
    case "angular":
      return (
        <>
          <path d="M24 5 39 12 36 36 24 43 12 36 9 12 24 5Z" />
          <path d="M17 34 24 14l7 20M20 28h8" data-accent />
        </>
      );
    case "svelte":
      return (
        <>
          <path d="M31 10c-5-3-13-1-16 4-2 3-1 7 2 9l12 7c2 1 2 4 0 5-3 2-8 1-10-2" />
          <path d="M17 19c2-3 7-4 10-2l5 3M31 29c-2 4-8 5-12 2" data-accent />
        </>
      );
    case "tailwind":
      return (
        <>
          <path d="M8 27c5-10 12-10 20-4 5 4 9 4 12-2" />
          <path d="M8 35c5-10 12-10 20-4 5 4 9 4 12-2" data-accent />
        </>
      );
    case "figma":
      return (
        <>
          <circle cx="20" cy="12" r="6" />
          <circle cx="20" cy="24" r="6" />
          <circle cx="20" cy="36" r="6" data-accent />
          <circle cx="32" cy="12" r="6" data-accent />
          <circle cx="32" cy="24" r="6" />
        </>
      );
    case "framer":
      return <path d="M14 7h20v12H24l10 10H24v12L14 31h10L14 21h20" data-float />;
    case "gsap":
      return (
        <>
          <path d="M8 31c11 2 18-1 22-10" />
          <path d="M25 12h15l-5 15M18 37c8-1 15-5 22-13" data-accent />
        </>
      );
    case "threejs":
      return (
        <>
          <path d="M24 6 40 34 8 34 24 6Z" />
          <path d="M24 6v28M8 34l16-12 16 12" data-accent />
        </>
      );
    case "ui-design":
      return (
        <>
          <rect x="8" y="10" width="32" height="28" rx="4" />
          <path d="M14 18h20M14 26h12M31 26h3" data-accent />
        </>
      );
    case "code":
      return (
        <>
          <path d="M18 16 10 24l8 8" />
          <path d="M30 16 38 24l-8 8" data-accent />
          <path d="M26 12 22 36" />
        </>
      );
    case "motion":
      return (
        <>
          <path d="M8 28h13l-5 8 24-18H27l5-8L8 28Z" />
          <path d="M12 14h10M8 20h8" data-accent />
        </>
      );
    case "architecture":
      return (
        <>
          <rect x="8" y="8" width="12" height="12" />
          <rect x="28" y="8" width="12" height="12" data-accent />
          <rect x="18" y="28" width="12" height="12" />
          <path d="M20 14h8M34 20v8M24 28v-8" />
        </>
      );
    case "cms":
      return (
        <>
          <path d="M10 15c0-4 28-4 28 0s-28 4-28 0Zm0 0v18c0 4 28 4 28 0V15" />
          <path d="M10 24c0 4 28 4 28 0" data-accent />
        </>
      );
    case "performance":
      return (
        <>
          <path d="M9 31a16 16 0 1 1 30 0" />
          <path d="M24 31 34 17" data-accent />
          <path d="M14 34h20" />
        </>
      );
    case "responsive":
      return (
        <>
          <rect x="8" y="11" width="22" height="28" rx="3" />
          <rect x="32" y="20" width="8" height="19" rx="2" data-accent />
        </>
      );
    case "award":
      return (
        <>
          <circle cx="24" cy="17" r="9" />
          <path d="M18 26 15 41l9-5 9 5-3-15" data-accent />
        </>
      );
    case "email":
      return (
        <>
          <rect x="7" y="13" width="34" height="24" rx="3" />
          <path d="m9 16 15 12 15-12" data-accent />
        </>
      );
    case "phone":
      return (
        <>
          <path d="M17 8h14l2 7-6 3c2 5 5 8 10 10l3-6 7 2v14c0 2-2 3-4 3C23 40 8 25 8 9c0-2 1-1 9-1Z" />
          <path d="M29 11h7v7" data-accent />
        </>
      );
    case "linkedin":
      return (
        <>
          <rect x="8" y="8" width="32" height="32" rx="4" />
          <path d="M16 22v12M16 15v.2M24 34V22" />
          <path d="M24 27c0-4 8-7 8 1v6" data-accent />
        </>
      );
    case "arrow":
      return (
        <>
          <path d="M12 36 36 12" />
          <path d="M18 12h18v18" data-accent data-float />
        </>
      );
  }
}
