# Amit CV Portfolio

Personal portfolio site for Amit Roy, built with Next.js 15, React 19, TypeScript, Tailwind CSS, SCSS modules, Lenis, and Framer Motion.

## Documentation

- [Project rules](./RULES.md)
- [Architecture](./ARCHITECTURE.md)
- [Folder structure](./FOLDER_STRUCTURE.md)

Before changing the app, study the current project shape first. After changing folders, architecture, scripts, or conventions, update the matching document above.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev
npm run lint
npm run build:development
npm run build:production
npm run start:development
npm run start:production
npm run export:development
npm run export:production
```

The project uses `.env.development` and `.env.production` through `env-cmd`.

## Project Shape

- `app/layout.tsx`: root layout, metadata, header, footer, and custom cursor.
- `app/page.tsx`: homepage section composition.
- `app/components/`: portfolio sections and site chrome.
- `components/ui/`: reusable UI primitives.
- `theme/`: SCSS helpers and shared global classes.
- `utilities/`: constants and static data.
- `public/`: static assets, fonts, favicon, and manifest files.

## Quality Checklist

- Keep TypeScript strict and component props typed.
- Use `@/` aliases for internal imports.
- Use `cn()` for class merging.
- Keep route files thin and component responsibilities focused.
- Run `npm run lint` after meaningful code changes.
- Update docs whenever structure or conventions change.
