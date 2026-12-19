# AI Usage

Each entry records the contributor, AI tool(s), summary of changes, and verification.

## Merged into `main`

### Core platform, routing, and design system
- Alireza Arabshahi | Codex | Initialized the React, TypeScript, and Vite project, sample routes, Docker, Nginx, GitHub Actions, and Vercel setup | Checked: route review, local testing, deployment link
- Baran Sheikhestani | ChatGPT + Codex | Built design tokens, light/dark themes, typography, shared layout, and the Bento home page | Checked: browser, lint, tests, build
- Alireza Arabshahi (with Baran Sheikhestani) | Codex | Added bilingual data models, slug routes, URL-backed filters, browser history handling, and separated data from functions | Checked: tests, build

### Features, filters, and print/PDF résumés
- Baran Sheikhestani | Codex | Implemented command palette (`Ctrl/⌘+K`), member availability data and URL filter (`#37`), résumé PDF downloads and print styles (`@media print`), and QA fixes | Checked: browser, Safari, lint, tests, build
- Alireza Arabshahi | Codex | Added bilingual availability badges, URL filter validation, and forced-colors focus styles (`#37`) | Checked: browser, lint, tests, build

### Intro animation, articles, and CI
- Alireza Arabshahi and Baran Sheikhestani | Codex + ImageGen | Built the apartment intro concept and implementation across iterations (initial window/AVIF prototype, Safari/mobile adjustments, and theme-aware video intro with poster and skip/reduced-motion support) | Checked: browser, Safari, Lighthouse, lint, tests, build
- Alireza Arabshahi | Codex + ImageGen | Added Markdown article rendering, FilmCheck showcase, bilingual articles, reading time, homepage post previews, and CI/format checks | Checked: browser, Lighthouse, lint, tests, format, build
- Baran Sheikhestani | ChatGPT + Codex | Drafted and translated the color palette and design-to-code articles, and refined layouts, icons, banners, and responsive assets | Checked: browser, Safari, Lighthouse, lint, tests, format, build

## Closed or superseded work

- Baran Sheikhestani | Codex | Explored return-navigation filter validation and regression test in PR #23 (closed; equivalent fixes merged in PR #24) | Checked: tests, browser
- Baran Sheikhestani | Codex + media generation tools | Built an early skippable WebM/MP4 intro prototype (superseded in PR #31 and later PR #44) | Checked: tests, Chromium

## Recent / delivery branch (PR #50)

- Alireza Arabshahi | Codex + ImageGen | Iterated on bilingual article texts, closing sections, and cover/inline artwork (including multiple visual refinements on the bootcamp cover) | Checked: lint, tests, build, image dimensions and transparency
- Baran Sheikhestani | Codex | Refined mobile/desktop navigation, footer wave, article illustrations, and accessible project search guidance across themes and viewports | Checked: browser, lint, tests, format, build
- Alireza Arabshahi | Codex | Updated README, Playwright screenshot, CI/repo cross-checks, intro/hero curtain behavior, and AI usage documentation | Checked: browser, Lighthouse, 119 tests, lint, format, build

## Project showcase

- Alireza Arabshahi | Codex | Redesigned the README with carousel artwork, competition result, team portraits and a compact showcase PDF | Checked: Chromium banner rendering, PDF page count and links, repository paths.
- Alireza Arabshahi | Codex | Added the original logo, labeled both portraits and featured the homepage and journal grid in the README | Checked: Chromium rendering and image paths.
- Alireza Arabshahi | Codex | Excluded documentation from the Docker build context | Checked: existing ignore rules and Dockerfile COPY instructions.

## Logging rules

- Include contributor name, AI tool(s), change summary, and verification method for each AI-assisted change.
- Never paste secrets, tokens, or `.env` files into AI chats or commit them to the repository.
