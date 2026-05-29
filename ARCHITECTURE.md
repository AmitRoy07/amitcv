# Architecture

This project is a personal portfolio site for Amit Roy. It uses the Next.js App Router and composes the homepage from focused visual sections.

## Runtime Flow

1. `app/layout.tsx` defines the HTML shell, font, metadata, favicon/manifest config, and global chrome.
2. `app/page.tsx` stays thin and renders the cinematic homepage composition.
3. `app/components/cinematicHome/CinematicHome.tsx` wraps the homepage in Lenis and the sound provider, then dynamically loads client-heavy chapters.
4. Shared chrome components render around the page: header, custom cursor, and footer.
5. Client-only animated sections use Lenis and Motion to bind scroll progress to transforms.
6. Static assets are served from `public/` and referenced through constants in `utilities/`.

## Main Modules

- `app/layout.tsx`: root layout, metadata, font setup, header/footer mounting, custom cursor mounting.
- `app/page.tsx`: thin route entry for the creative studio homepage.
- `app/premium/page.tsx`: separate premium portfolio route with a cleaner editorial direction.
- `app/classic/page.tsx`: route that preserves the older intro, FAQ, and tech stack animation components.
- `app/components/cinematicHome`: client composition layer, Lenis wrapper, sound provider, and dynamic section imports.
- `app/components/cinematicPreloader`: opening loading/title sequence.
- `app/components/cinematicHero`: profile-led cinematic hero scene.
- `app/components/storyTimeline`: scroll story from 2020 to present.
- `app/components/featuredWork`: case-study cards and detail modal.
- `app/components/skillsUniverse`: CSS 3D/orbiting skill constellation.
- `app/components/designPhilosophy`: kinetic editorial statements.
- `app/components/awardsCredits`: recognition credit sequence.
- `app/components/contactFinale`: final contact scene.
- `app/components/soundController`: optional native Audio API controller and sound context.
- `app/components/premiumPortfolio`: Lenis wrapper and composition for the `/premium` route.
- `app/components/premiumHero`: clean premium hero with profile image and cursor spotlight.
- `app/components/selectedWork`: stacked editorial project panels.
- `app/components/aboutExperience`: resume-driven bio, stats, and current role.
- `app/components/skillsShowcase`: grouped animated skill pills.
- `app/components/awardsShowcase`: minimal recognition rows.
- `app/components/contactCTA`: final premium contact section.
- `app/components/classicPortfolio`: composition layer for the older original sections.
- `app/components/agencyPortfolio`: Lenis wrapper and composition for the main creative studio route.
- `app/components/introReveal`: short typographic identity reveal.
- `app/components/agencyHero`: asymmetric hero with oversized editorial type and masked portrait.
- `app/components/manifesto`: large philosophy statement.
- `app/components/projectIndex`: experimental stacked project index.
- `app/components/experienceStudio`: stats and current role proof section.
- `app/components/capabilities`: expandable capability rows.
- `app/components/technologyIndex`: technical index and marquee.
- `app/components/recognition`: compact award index.
- `app/components/finalContact`: final contact CTA.
- `app/components/intro`: profile hero/intro section.
- `app/components/faq`: scroll-based FAQ/testimonial section.
- `app/components/textScrollAnimation`: animated tech stack text and icon section.
- `app/components/common/header`: logo and full-screen menu overlay.
- `app/components/common/footer`: contact CTA, footer links, social links.
- `components/ui`: reusable UI primitives that are not route-specific.
- `theme/`: SCSS helpers, global module classes, and shared visual primitives.
- `utilities/`: static paths, portfolio content, project data, skill data, and social-link data.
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
- `public/assets/cinematic`: slots for AI-generated cinematic posters/backgrounds.
- `public/assets/audio`: slots for optional ambient and interaction audio.

Reference reusable paths through `UTILITY_CONSTANT` so components do not duplicate asset strings.
Portfolio story content and cinematic asset paths live in `utilities/portfolio.constant.ts`.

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
