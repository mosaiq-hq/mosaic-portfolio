## Project overview

- **MOSAIC** is a bilingual (`fa` / `en`, RTL / LTR) team portfolio built with React, strict TypeScript, Vite, TanStack Router, and CSS Modules.
- Key features include URL-backed project search and filters (`/projects`), team availability badges and URL filter (`/team?available=true`), shared résumé pages (`/team/:slug`) with PDF downloads and print styles (`@media print`), lazy-loaded Markdown blog articles (`src/data/articles/*.md`), light/dark themes, a `Ctrl/⌘ + K` command palette, and a theme-aware home page intro.

## Commands

- `npm ci` installs dependencies from `package-lock.json`.
- `npm run dev` starts Vite and regenerates `src/routeTree.gen.ts` when routes change.
- `npm run format` formats the codebase with Prettier (`README.md`, `AI-USAGE.md`, `src/data/articles`, and `src/routeTree.gen.ts` are excluded).
- `npm run format:check`, `npm run lint`, `npm test`, and `npm run build` mirror the GitHub Actions CI pipeline. Run all four before opening or updating a PR.

## Folders and import rules

- `src/routes/` defines pages and the shared root layout (`__root.tsx`).
- `src/main.tsx` mounts TanStack Router using `src/routeTree.gen.ts`. Commit updates to `src/routeTree.gen.ts` whenever route files change (it is ignored by ESLint and Prettier).
- `src/components/` holds reusable UI (`intro/`, `layout/`, `ui/`), `src/hooks/` holds UI hooks, and `src/context/` manages persisted language and theme state.
- `src/data/` holds only TypeScript types and static content (`members.ts`, `projects.ts`, `posts.ts`, and `articles/*.md`). No functions or runtime logic.
- `src/lib/` holds pure, framework-independent utilities (filters, normalization, formatting, Markdown parsing, and data relations).
- `src/styles/` holds design tokens, light/dark themes, font definitions, and shared layout styles.
- Imports must flow one way: `data` ← `lib` ← `hooks` / `components` / `context` ← `routes`.
- Place unit tests next to the source file they test (`*.test.ts(x)`), shared fixtures in `src/test/`, and route/page integration tests at the root of `src/` (`routes.test.ts`, `pages.test.tsx`).

## Code & safety rules

- Keep TypeScript `strict` clean and use `import type` for type-only imports (`verbatimModuleSyntax` is enabled).
- Maintain bilingual parity (`en` and `fa`), RTL/LTR layout support, keyboard accessibility, and `prefers-reduced-motion` fallbacks for any UI change.
- Never commit or paste secrets, API tokens, or `.env` files into the repository or assistant conversations.

## Pull requests & AI usage

- Every change to `main` must go through a feature branch and Pull Request, pass all CI checks (`format:check`, `lint`, `test`, `build`, and Docker build), and be reviewed by the other team member before merging.
- Record AI-assisted work in `AI-USAGE.md` with the contributor's name, the AI tool used, what changed, and how it was verified.
