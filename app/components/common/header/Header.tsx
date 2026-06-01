"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import global from "@/theme/global/global.module.scss";
import { UTILITY_CONSTANT } from "@/utilities/utilityConstant";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const CINEMATIC_NAV = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Tech", href: "#technologies" },
  { label: "Contact", href: "#contact" },
];

const PREMIUM_NAV = [
  { label: "Home", href: "#premium-home" },
  { label: "Work", href: "#premium-work" },
  { label: "About", href: "#premium-about" },
  { label: "Skills", href: "#premium-skills" },
  { label: "Contact", href: "#premium-contact" },
];

const CLASSIC_NAV = [
  { label: "Home", href: "#classic-home" },
  { label: "Work", href: "#work" },
  { label: "FAQ", href: "#classic-faq" },
  { label: "Skills", href: "#skills" },
  { label: "Recognition", href: "#recognition" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const pathname = usePathname();
  const isPremiumRoute = pathname?.startsWith("/premium");
  const isClassicRoute = pathname?.startsWith("/classic");
  const navItems = isPremiumRoute
    ? PREMIUM_NAV
    : isClassicRoute
      ? CLASSIC_NAV
      : CINEMATIC_NAV;
  const homeHref = isPremiumRoute
    ? "#premium-home"
    : isClassicRoute
      ? "#classic-home"
      : "#home";

  // Hydration marker
  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll only while the menu is open.
  useEffect(() => {
    if (!open) {
      return;
    }

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const itemBase =
    "transform transition duration-500 ease-out will-change-transform";

  const menuContentClasses = cn(
    "mx-auto max-w-6xl px-6",
    isHydrated
      ? "mt-[90px] pb-12 overflow-auto max-h-[calc(100%-90px)]"
      : "py-12"
  );

  return (
    <header className='w-full absolute top-0 left-0 z-[99]'>
      <div className={cn(global.custom_container)}>
        <div className='flex items-center justify-between w-full gap-4'>
          {/* Logo */}
          <Link
            href={homeHref}
            className={cn(
              "flex items-center relative py-3 z-[100]"
            )}>
            <Image
              src={UTILITY_CONSTANT.IMAGE.COMMON.WHITE_LOGO}
              alt='logo'
              width={196}
              height={64}
            />
          </Link>

          {/* Hamburger (ONLY control) */}
          <button
            type='button'
            onClick={() => setOpen((v) => !v)}
            aria-haspopup='dialog'
            aria-expanded={open}
            aria-controls='site-menu'
            className='group relative z-[100] inline-flex items-center justify-center h-12 w-12 rounded-full border border-clr_text_neutral_light/20 bg-clr_bg_secondary/35 backdrop-blur-xl hover:bg-clr_text_primary_yellow transition cursor-pointer text-clr_text_primary hover:text-clr_text_secondary dark:text-white'>
            {/* 3 bars (Tailwind-only) */}
            <span aria-hidden className='relative block h-5 w-6'>
              {/* Top bar */}
              <span
                className='
        absolute left-1/2 top-1/2 block h-[2px] w-6 -translate-x-1/2 -mt-2 rounded bg-current
        transition-all duration-300 ease-out
        group-aria-expanded:mt-0 group-aria-expanded:rotate-45
      '
              />
              {/* Middle bar */}
              <span
                className='
        absolute left-1/2 top-1/2 block h-[2px] w-6 -translate-x-1/2 rounded bg-current
        transition-all duration-300 ease-out
        group-aria-expanded:opacity-0 group-aria-expanded:scale-x-0
      '
              />
              {/* Bottom bar */}
              <span
                className='
        absolute left-1/2 top-1/2 block h-[2px] w-6 -translate-x-1/2 mt-2 rounded bg-current
        transition-all duration-300 ease-out
        group-aria-expanded:mt-0 group-aria-expanded:-rotate-45
      '
              />
            </span>

            <span className='sr-only'>Toggle menu</span>
          </button>
        </div>
      </div>

      {/* ===== Full-screen overlay menu ===== */}
      <div
        id='site-menu'
        role='dialog'
        aria-modal='true'
        className={cn(
          "fixed inset-0 z-[98] pointer-events-none",
          open && "pointer-events-auto"
        )}
        /* removed onClick close on container */
      >
        {/* Dim backdrop (visual only now) */}
        <div
          className={cn(
            "absolute inset-0 bg-clr_bg_secondary/70 backdrop-blur-sm opacity-0 transition-opacity duration-300",
            open && "opacity-100"
          )}
          /* no click handler here */
        />

        {/* Full-screen panel with clip-path reveal */}
        <div
          className={cn(
            "absolute inset-0 bg_texture text-neutral-900",
            "transition-[clip-path] duration-500 ease-out",
            "[clip-path:circle(0%_at_100%_0)]",
            open && "[clip-path:circle(150%_at_100%_0)]"
          )}
          /* keep clicks inside without closing */
          onClick={(e) => e.stopPropagation()}>
          {/* Removed Close (X) button */}

          {/* Menu content */}
          <div className={menuContentClasses}>
            <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
              {navItems.map((item, i) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: `${100 + i * 60}ms` }}
                  className={cn(
                    "group cinematic-panel rounded-2xl p-8 text-clr_text_primary",
                    "hover:shadow-lg hover:-translate-y-0.5",
                    itemBase,
                    !open
                      ? "opacity-0 translate-y-4"
                      : "opacity-100 translate-y-0"
                  )}>
                  <h3 className='text-2xl font-black uppercase tracking-wide consolas text-white'>
                    {item.label}
                  </h3>

                  <span className='mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase consolas tracking-widest text-clr_text_primary_yellow'>
                    Explore
                    <span className='transition-transform group-hover:translate-x-1'>
                      →
                    </span>
                  </span>
                </a>
              ))}
            </div>

            {/* Footer row */}
            <div
              className={cn(
                "mt-10 flex flex-wrap items-center justify-between gap-4",
                itemBase,
                !open ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
              )}
              style={{ transitionDelay: `${100 + navItems.length * 60}ms` }}>
              <div className='flex items-center gap-3'>
                <a href='#' className='underline hover:no-underline'>
                  Privacy
                </a>
                <span className='opacity-30'>•</span>
                <a href='#' className='underline hover:no-underline'>
                  Terms
                </a>
              </div>
              {/* You can keep a CTA here if you like; it won't close the menu now */}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
