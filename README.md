# MOSAIC Portfolio

MOSAIC is the shared portfolio of Alireza Arabshahi and Baran Sheikhestani. Built as the capstone for a frontend bootcamp, it brings together their résumés, projects, and articles in English and Persian. The site supports left-to-right and right-to-left layouts, and remembers the selected language and light or dark theme.

**Live site** · [mosaiq.ir](https://mosaiq.ir)

[![MOSAIC home page in English and light mode](docs/demo.jpg)](https://mosaiq.ir)

## Explore the site

| Route | What you can do |
| --- | --- |
| `/` | Watch or skip the theme-specific video intro on a direct home page visit. Meet the team, browse featured projects and articles, and find contact links. |
| `/team` and `/team/:slug` | Check member availability and open a shareable résumé with related projects and articles. Download the member’s PDF or print the web résumé. |
| `/projects` and `/projects/:slug` | Search Persian and English titles or tags and filter by member or tag. Share the filtered URL or open a project to see contributions, outcomes, and links. |
| `/blog` and `/blog/:slug` | Browse published articles with covers, author links, publication dates, reading times, and related posts. |
| Unknown route or slug | Find links back to the main sections from the 404 page. |

Press `Ctrl+K` or `⌘K` to open the bilingual command palette for search, navigation, and quick theme or language changes.

Availability appears on team cards and résumés. Share [the available-members view](https://mosaiq.ir/team?available=true) or read the [change request](docs/change-request.md).

## Run locally

Use Node.js 22.x (22.13 or later) to match CI. Open the URL printed by Vite.

```bash
npm ci
npm run dev
```

## Project structure

The site uses React, strict TypeScript, Vite, TanStack Router, and CSS Modules.

- `src/data/` stores bilingual content and shared types. To add a project, create a record in `src/data/projects.ts` and list the contributors’ slugs in `memberSlugs`.
- `src/lib/` contains framework-independent logic, including filters, formatting, article loading and parsing, and content relationships.
- `src/components/` holds reusable UI, `src/hooks/` holds UI hooks, and `src/context/` manages language and theme preferences. Shared styles live in `src/styles/`.
- `src/routes/` defines the pages. The TanStack Router Vite plugin regenerates `src/routeTree.gen.ts` when routes change. Include the generated file with route changes.
- `src/assets/` holds assets imported by the app. Downloadable résumé PDFs live in `public/resumes/`.

### Add an article

1. Create `<slug>.en.md` and `<slug>.fa.md` in `src/data/articles/`. Separate paragraphs with blank lines. Article text supports level-two headings (`##`), block quotes (`>`), and bold text (`**text**`).
2. Add a record with the same slug in `src/data/posts.ts`. Set the cover with `cover` and register inline illustrations in `bodyImages`. To embed an illustration, put `![Alt text](image-key "Optional caption")` on its own block using a key from `bodyImages`. The detail route loads both translations on demand.
3. Keep the status as `draft` while either translation is incomplete. Set `status: 'published'` to list the article and use `featuredOnHome` to make it eligible for the home page journal.

## Checks and deployment

```bash
npm run format:check
npm run lint
npm test
npm run build
```

Use `npm run format` to apply Prettier. The README and AI usage log are excluded from automatic formatting.

GitHub Actions installs dependencies from the lockfile, runs these checks, and builds the Docker image. After the checks pass, same-repository PRs targeting `main` receive a Vercel preview, and pushes to `main` deploy to production. Deployment links appear in the [workflow run summaries](https://github.com/mosaiq-hq/mosaic-portfolio/actions). The Docker image serves Vite’s static output through Nginx.

Tests cover content contracts, filters, route loaders, preferences, and rendered page states. Keep unit tests beside their source files, route and page tests at the root of `src/`, and shared fixtures in `src/test/`. Add or update a test with behavior changes. For browser review, open and reload a direct résumé link, try PDF download and print preview, share a filtered Projects URL and check back navigation, and follow a blog author link to their résumé. Check the 404 page, mobile navigation, keyboard controls, and language and theme persistence after reload.

## Team contributions

| Contributor | Work | Pull requests |
| --- | --- | --- |
| Alireza Arabshahi | React and TypeScript scaffold, Docker, and automated deployment | [#5](https://github.com/mosaiq-hq/mosaic-portfolio/pull/5), [#10](https://github.com/mosaiq-hq/mosaic-portfolio/pull/10) |
| Baran Sheikhestani | UI foundations, visual identity, themes, localization, and page layouts | [#11](https://github.com/mosaiq-hq/mosaic-portfolio/pull/11), [#12](https://github.com/mosaiq-hq/mosaic-portfolio/pull/12) |
| Alireza Arabshahi | Bilingual data models, route loaders, URL-backed project filters, and repository structure | [#13](https://github.com/mosaiq-hq/mosaic-portfolio/pull/13), [#15](https://github.com/mosaiq-hq/mosaic-portfolio/pull/15), [#24](https://github.com/mosaiq-hq/mosaic-portfolio/pull/24) |
| Alireza Arabshahi | Original pixel-art intro and full-width home page panorama | [#25](https://github.com/mosaiq-hq/mosaic-portfolio/pull/25), [#29](https://github.com/mosaiq-hq/mosaic-portfolio/pull/29) |
| Baran Sheikhestani and Alireza Arabshahi | Apartment intro and home page transition. Baran worked on the initial version and portrait alignment. Alireza implemented the final animation and compressed its artwork. | [#31](https://github.com/mosaiq-hq/mosaic-portfolio/pull/31) |
| Alireza Arabshahi | Bilingual blog, Markdown article sources, FilmCheck, delivery tests, branding, and mobile intro adjustments | [#30](https://github.com/mosaiq-hq/mosaic-portfolio/pull/30), [#34](https://github.com/mosaiq-hq/mosaic-portfolio/pull/34), [#39](https://github.com/mosaiq-hq/mosaic-portfolio/pull/39) |
| Baran Sheikhestani | Command palette, team availability filter and tests, and QA fixes | [#35](https://github.com/mosaiq-hq/mosaic-portfolio/pull/35), [#40](https://github.com/mosaiq-hq/mosaic-portfolio/pull/40), [#41](https://github.com/mosaiq-hq/mosaic-portfolio/pull/41) |
| Alireza Arabshahi | Availability badges on team cards and résumés, plus the filter UI | [#42](https://github.com/mosaiq-hq/mosaic-portfolio/pull/42) |

Alireza wrote the articles about the bootcamp, working as a two-person team, and the intro animation. Baran wrote the color palette and design-to-code articles. Each byline links to the author’s résumé. Baran also contributed project filter validation and README updates in [PR #23](https://github.com/mosaiq-hq/mosaic-portfolio/pull/23), which was closed without merging.

### Recent pull requests

| PR | Contributor | Status | Changes |
| --- | --- | --- | --- |
| [#44](https://github.com/mosaiq-hq/mosaic-portfolio/pull/44) | Alireza Arabshahi | Merged | Theme-specific intro videos and posters, featured home page articles, improved Persian search, and formatting checks in CI. |
| [#45](https://github.com/mosaiq-hq/mosaic-portfolio/pull/45) | Baran Sheikhestani | Merged | Bilingual résumé print controls and print-specific layouts, alongside PDF downloads. |
| [#49](https://github.com/mosaiq-hq/mosaic-portfolio/pull/49) | Baran Sheikhestani | Merged | Responsive illustrations and layouts, motion and hover details, optimized initial asset loading, layout stability, and localized metadata. |
| [#50](https://github.com/mosaiq-hq/mosaic-portfolio/pull/50) | Alireza Arabshahi | Open | Expanded bilingual articles and illustrations, updated About artwork, responsive navigation and footer refinements, and a localized project search placeholder. |

See [AI-USAGE.md](AI-USAGE.md) for AI-assisted changes and how the team checked them.
