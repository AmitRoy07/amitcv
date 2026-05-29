# Architecture

This project is a personal portfolio site for Amit Roy. It uses the Next.js App Router and composes the homepage from focused visual sections.

## Runtime Flow

1. `app/layout.tsx` defines the HTML shell, font, metadata, favicon/manifest config, and global chrome.
2. `app/page.tsx` composes the homepage sections: intro, FAQ/testimonials, and tech stack animation.
3. Shared chrome components render around the page: header, custom cursor, and footer.
4. Client-only animated sections use Lenis and Framer Motion to bind scroll progress to transforms.
5. Static assets are served from `public/` and referenced through constants in `utilities/utilityConstant.ts`.

## Main Modules

- `app/layout.tsx`: root layout, metadata, font setup, header/footer mounting, custom cursor mounting.
- `app/page.tsx`: homepage composition.
- `app/components/intro`: profile hero/intro section.
- `app/components/faq`: scroll-based FAQ/testimonial section.
- `app/components/textScrollAnimation`: animated tech stack text and icon section.
- `app/components/common/header`: logo and full-screen menu overlay.
- `app/components/common/footer`: contact CTA, footer links, social links.
- `components/ui`: reusable UI primitives that are not route-specific.
- `theme/`: SCSS helpers, global module classes, and shared visual primitives.
- `utilities/`: static paths and social-link data.
- `lib/utils.ts`: shared utility helpers such as `cn()`.

## Component Boundaries

Route files should stay thin. New page-level features should be added as components under `app/components/<feature>` and composed from the route file.

Common UI that is reusable across pages belongs in `components/ui`. Site chrome that is specific to this portfolio belongs in `app/components/common`.

Data that changes independently from layout, such as social links or image paths, should live in `utilities/` with explicit types when practical.

## Styling Architecture

The project uses three styling layers:

- Global base and design tokens in `app/globals.css`.
- Shared SCSS helpers and reusable classes in `theme/`.
- Component-scoped SCSS modules beside section components.

Tailwind utilities are used for local layout and state styling. SCSS modules are used when the component needs structured or reusable section styles.

## Animation Architecture

Scroll animation components are client components. They use:

- `ReactLenis` for smooth scroll behavior.
- `useScroll` to read section-relative progress.
- `useTransform` to map scroll progress into opacity, height, translation, rotation, and scale.

Keep animation configuration close to the animated section unless it becomes shared by multiple sections.

## Asset Architecture

Public assets are stored under `public/`:

- `public/assets/images/common`: logos and shared images.
- `public/assets/images/Intro`: profile images.
- `public/assets/images/svg`: technology icons.
- `public/fonts`: local Consolas font files.
- Root-level favicon and manifest files.

Reference reusable paths through `UTILITY_CONSTANT` so components do not duplicate asset strings.

## Future Expo Architecture

If an Expo React TypeScript app is added, keep it separate from this Next.js app unless there is a deliberate monorepo plan. A recommended Expo shape is:

```text
expo-app/
  app/ or src/navigation/
  src/components/
  src/screens/
  src/hooks/
  src/services/
  src/theme/
  src/assets/
  src/types/
```

Share only framework-neutral code between Next.js and Expo, such as TypeScript types, validation helpers, constants, and pure formatting utilities. Do not share DOM-specific components with React Native.
