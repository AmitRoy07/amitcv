# Folder Structure

Current root structure:

```text
amitcv/
  app/
    classic/
    premium/
    components/
      agencyHero/
      agencyPortfolio/
      classicPortfolio/
      aboutExperience/
      awardsShowcase/
      common/
        footer/
        header/
      awardsCredits/
      cinematicHero/
      cinematicHome/
      cinematicPreloader/
      contactCTA/
      contactFinale/
      designPhilosophy/
      faq/
      featuredWork/
      intro/
      layout/
      premiumHero/
      premiumPortfolio/
      selectedWork/
      skillsShowcase/
      skillsUniverse/
      soundController/
      storyTimeline/
      textScrollAnimation/
    globals.css
    layout.tsx
    page.tsx
  components/
    ui/
  lib/
    utils.ts
  public/
    assets/
      audio/
      cinematic/
      images/
        Intro/
        common/
        svg/
    fonts/
    favicon files and site.webmanifest
  theme/
    global/
    sass/
  utilities/
  components.json
  eslint.config.mjs
  next.config.ts
  package.json
  postcss.config.mjs
  tsconfig.json
```

## Folder Responsibilities

- `app/`: Next.js App Router files, route-level layouts, pages, and route-specific components.
- `app/components/`: portfolio sections and site-specific components used by App Router pages.
- `app/components/common/`: shared site chrome such as header and footer.
- `components/ui/`: reusable UI primitives and shadcn-style components.
- `lib/`: small shared helper functions.
- `public/`: static files served directly by Next.js.
- `theme/global/`: shared SCSS module classes and global visual primitives.
- `theme/sass/`: SCSS functions, mixins, and helper partials.
- `utilities/`: constants, static data, portfolio story data, project lists, skill lists, and reusable config objects.

## Naming Rules

- React components: `PascalCase.tsx`.
- Component styles: `ComponentName.module.scss`.
- Constants: descriptive names ending with `.constant.ts` or `.constant.tsx` when JSX is stored.
- Utility helpers: short descriptive names in `lib/` or `utilities/`.
- Public assets: lowercase or descriptive names; keep related assets grouped by feature.

## Adding a New Homepage Section

1. Create `app/components/<section-name>/<SectionName>.tsx`.
2. Add `app/components/<section-name>/<SectionName>.module.scss` if section styles are more than simple utilities.
3. Move reusable data into `utilities/` if the section has lists, links, image paths, or repeated copy.
4. Import and compose the section in `app/page.tsx`.
5. Update this file if the new folder changes the structure.

## Cinematic Homepage Sections

- `cinematicHome`: client wrapper for Lenis, sound context, and dynamic imports.
- `cinematicPreloader`: title/loading sequence and sound entry action.
- `cinematicHero`: profile image, hero copy, particles, and depth layers.
- `storyTimeline`: scroll-based career journey.
- `featuredWork`: project cards and detail modal.
- `skillsUniverse`: interactive skill constellation.
- `designPhilosophy`: editorial kinetic text.
- `awardsCredits`: recognition sequence.
- `contactFinale`: final contact CTA.
- `soundController`: optional audio state and toggle.

## Premium Route Sections

The `/premium` route is a cleaner portfolio direction without sound or cinematic drama.

- `premiumPortfolio`: Lenis wrapper and route composition.
- `premiumHero`: large editorial hero with cursor spotlight.
- `selectedWork`: stacked project showcase.
- `aboutExperience`: resume bio, stats, and current role card.
- `skillsShowcase`: grouped skill pills.
- `awardsShowcase`: recognition rows.
- `contactCTA`: final contact block.

## Classic Route

The `/classic` route keeps the older components available:

- `classicPortfolio`: composes `Intro`, `FAQ`, and `Skiper31`.

## Main Creative Studio Route

The `/` route presents Amit as a one-person creative technology studio:

- `agencyPortfolio`: Lenis wrapper and main route composition.
- `introReveal`: short premium identity reveal.
- `agencyHero`: asymmetric hero with profile image treatment.
- `manifesto`: philosophy statement.
- `projectIndex`: stacked project rows with hover preview.
- `experienceStudio`: proof, stats, and current role.
- `capabilities`: expandable capability rows.
- `technologyIndex`: grouped technology index.
- `recognition`: award rows.
- `finalContact`: closing CTA.

## Adding Shared UI

Use `components/ui/` for primitives that can be reused across pages or sections, such as tooltip, cursor, buttons, cards, inputs, modals, and icons.

Keep route-specific components under `app/components/` so the project does not blur shared UI and page content.

## Future Expo Folder Structure

If an Expo React TypeScript app is introduced, use a separate app folder:

```text
expo-app/
  app/
  src/
    assets/
    components/
    hooks/
    navigation/
    screens/
    services/
    theme/
    types/
```

Keep platform-specific files close to their feature:

```text
src/components/ProfileCard/
  ProfileCard.tsx
  ProfileCard.ios.tsx
  ProfileCard.android.tsx
  ProfileCard.styles.ts
```
      aboutExperience/
      awardsShowcase/
      contactCTA/
      premiumHero/
      premiumPortfolio/
      selectedWork/
      skillsShowcase/
      capabilities/
      experienceStudio/
      finalContact/
      introReveal/
      manifesto/
      projectIndex/
      recognition/
      technologyIndex/
