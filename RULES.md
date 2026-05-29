# Project Rules

These rules apply to this portfolio project and to any future React Native Expo work created from it. Before changing code, study the current files, follow existing patterns, and update these documents when architecture, scripts, folders, or conventions change.

## Current Stack

- Framework: Next.js 15 App Router with React 19 and TypeScript.
- Styling: Tailwind CSS 4, SCSS modules, global SCSS helpers, and CSS variables in `app/globals.css`.
- Animation: `motion`/Framer Motion and `lenis`.
- UI utilities: shadcn-style aliases, Radix Tooltip, Lucide, React Icons, `cn()` from `lib/utils.ts`.
- Assets: images, icons, fonts, favicon files, and manifest live in `public/`.

## Core Engineering Rules

- Keep TypeScript strict. Prefer explicit prop/data types for components and constants.
- Keep components small and single-purpose. A section component should render one section and delegate reusable UI.
- Keep route files thin. `app/page.tsx` should compose sections; business/UI details belong in components.
- Use `@/` imports for project modules, matching `tsconfig.json`.
- Use `cn()` for conditional or merged class names.
- Store reusable constants in `utilities/`, not inside page files.
- Prefer `next/image` for local images unless animation/layout constraints require a normal `img`.
- Use semantic HTML for sections, headings, links, buttons, and navigation.
- Keep accessibility attributes on interactive UI, especially menu dialogs and toggles.
- Do not add new dependencies unless they remove real complexity or match the established stack.
- Keep script dependencies installed and documented. `next-sitemap` is included because the existing build/export scripts call it.
- Run `npm run lint` before handing off meaningful code changes.

## SOLID Rules for React/TypeScript

- Single Responsibility: components render one concern; hooks handle one behavior; constants hold one type of data.
- Open/Closed: add new sections or variants by adding data/config and composing components, not by editing unrelated components.
- Liskov Substitution: shared components must work with any valid prop values declared by their types.
- Interface Segregation: component props should be focused; do not pass large objects when only a few fields are needed.
- Dependency Inversion: UI components should depend on props and small helpers, not directly on unrelated modules or hard-coded data.

## Styling Rules

- Use SCSS modules for section-specific styles: `Component.module.scss` beside `Component.tsx`.
- Use `theme/global/global.module.scss` for reusable layout classes such as containers and padding.
- Use Tailwind for utility-level spacing, layout, color tokens, states, and responsive tweaks.
- Prefer tokens from `app/globals.css` over hard-coded colors.
- Keep mobile behavior explicit. Check narrow widths after changing layout, header, footer, or animated sections.

## Client and Server Component Rules

- Use server components by default in `app/`.
- Add `"use client"` only when using state, effects, refs, browser APIs, animation hooks, or interactive handlers.
- Keep browser-only libraries such as Lenis and Framer Motion inside client components.
- Do not read browser globals during server render.

## Animation Rules

- Keep scroll animations isolated inside client components.
- Store animation timings and item data as typed constants.
- Prefer transform and opacity animations for performance.
- Respect layout stability: avoid animations that unexpectedly resize parent layouts unless the reveal effect is intentional.

## Expo React TypeScript Rules

Use these if an Expo app or shared Expo package is added later.

- Use Expo with TypeScript templates and keep `strict` enabled.
- Keep navigation, screens, components, hooks, services, assets, and theme separated.
- Use `StyleSheet.create`, NativeWind, or a chosen design system consistently. Do not mix styling strategies randomly.
- Keep platform-specific code in `*.ios.tsx`, `*.android.tsx`, or small adapter modules.
- Avoid direct `window`/DOM APIs. Use React Native and Expo APIs.
- Keep API calls in services, stateful logic in hooks, and presentational UI in components.
- Prefer Expo SDK libraries for device features before adding custom native modules.
- Test on iOS, Android, and web when the feature claims cross-platform support.

## Documentation Rule

Every structural or architectural change must include a quick documentation check:

- If folders change, update `FOLDER_STRUCTURE.md`.
- If runtime flow, component boundaries, or major libraries change, update `ARCHITECTURE.md`.
- If conventions, scripts, or quality rules change, update `RULES.md`.
- If setup or commands change, update `README.md`.
