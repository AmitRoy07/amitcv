# Folder Structure

Current root structure:

```text
amitcv/
  app/
    components/
      common/
        footer/
        header/
      faq/
      intro/
      layout/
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
- `utilities/`: constants, static data, and reusable config objects.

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
