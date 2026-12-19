[![Mosaic, 2nd Place in the Hamrah Academy Front-End Bootcamp Competition](docs/mosaic.webp)](https://mosaiq.ir/)

<p align="center">
  <strong><a href="https://mosaiq.ir/">Visit Mosaic</a></strong> ·
  <a href="docs/Mosaic.pdf">View the showcase (PDF)</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="#project-structure">Explore the code</a>
</p>

**MOSAIC** is a shared portfolio for our projects, articles and résumés in English and Persian. We built it with React and TypeScript and earned **2nd place in the Hamrah Academy Front-End Bootcamp Competition**.

## Product showcase

[![Mosaic’s homepage, day and night views of the opening animation, and the five illustrated cards in the journal](docs/product.webp)](docs/product.webp)

Browse [projects](https://mosaiq.ir/projects) by contributor or follow an author from the [journal](https://mosaiq.ir/blog) to their [résumé](https://mosaiq.ir/team). Switching to Persian mirrors the layout. Mosaic remembers your language and theme when you return.

[![Meet the makers. Pencil portraits of Baran Sheikhestani and Alireza Arabshahi](docs/makers.webp)](https://mosaiq.ir/team)

> We started building a portfolio to show what each of us could do. **Mosaic itself became the best example of what we could build together.**

<details>
<summary>See the opening animation stills, full homepage and route guide</summary>

Look closely at the apartment windows in the opening animation. You’ll find both of us there. Switch themes to see the same street after dark.

[![The illustrated apartment building in daylight and at night](docs/intro.webp)](https://mosaiq.ir/)

[![Mosaic homepage in English and light mode](docs/demo.jpg)](https://mosaiq.ir/)

| Route | What you can do |
| --- | --- |
| `/` | Watch or skip the theme-aware video intro on a direct home page visit, browse featured projects and articles, and view team and contact links. |
| `/team` and `/team/:slug` | Filter available team members (`?available=true`), view shareable résumés with related projects and articles, download PDFs, or print résumés. |
| `/projects` and `/projects/:slug` | Search English and Persian titles or tags, filter by member or tag with shareable URLs, and inspect project details, contributions, and outcomes. |
| `/blog` and `/blog/:slug` | Read published bilingual articles with covers, author links, publication dates, reading times, and related posts. |
| Unknown route or slug | Navigate back to main sections from the 404 page. |

- **Command palette:** Press `Ctrl+K` or `⌘K` to search, navigate, or switch theme and language.
- **Availability & change request:** Availability badges appear on team cards and résumés. See [available members](https://mosaiq.ir/team?available=true) and the [change request](docs/change-request.md).
- **Accessibility & motion:** Built with keyboard navigation, accessible contrast/focus support, and `prefers-reduced-motion` fallbacks.

</details>

## Engineering highlights

- **Routing** · TanStack Router validates search parameters so a shared link can reopen a filtered project list.
- **Content** · Projects and articles reference member profiles by slug. Each résumé draws from the same data as the project gallery and journal.
- **Delivery** · GitHub Actions runs automated checks and builds the Docker image. See [checks and deployment](#checks-and-deployment) for the full workflow.

## Run locally

Requires Node.js 22.x (`22.13+`) to match CI.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Project structure

Built with React, strict TypeScript, Vite, TanStack Router, and CSS Modules.

* `src/data/` holds static bilingual data, TypeScript types, and Markdown article files (`src/data/articles/*.md`). To add a project, add an entry to `src/data/projects.ts` and list contributor slugs in `memberSlugs`.
* `src/lib/` holds pure, framework-independent logic for filtering, formatting, article loading/parsing, and content relations.
* `src/components/`, `src/hooks/`, and `src/context/` hold UI components, UI hooks, and persisted language/theme state; shared styles and tokens live in `src/styles/`.
* `src/routes/` defines route modules. The TanStack Router Vite plugin updates `src/routeTree.gen.ts` when routes change—commit the updated generated file with route changes.
* `src/assets/` holds app-imported media, and `public/resumes/` stores downloadable résumé PDFs.

### Add an article

1. Create `<slug>.en.md` and `<slug>.fa.md` in `src/data/articles/`. Separate paragraphs with blank lines; supported syntax includes `##` headings, `>` block quotes, `**bold**` text, and standalone inline illustrations (`![Alt text](image-key "Optional caption")`).
2. Add a matching entry in `src/data/posts.ts` with `cover` and `bodyImages` keys. Translations are loaded on demand when opening `/blog/:slug`.
3. Keep `status: 'draft'` while translations are unfinished; set `status: 'published'` to list the post and `featuredOnHome` when eligible for the home page.

## Checks and deployment

```bash
npm run format:check
npm run lint
npm test
npm run build
```

Run `npm run format` to format with Prettier (`README.md` and `AI-USAGE.md` are excluded from automatic formatting).

GitHub Actions installs from `package-lock.json`, runs these checks, and builds the Docker image (which serves Vite’s build output via Nginx). Passing same-repo PRs to `main` get Vercel preview deployments, and pushes to `main` deploy to production via the [workflow run summaries](https://github.com/mosaiq-hq/mosaic-portfolio/actions).

### Testing and QA

* **Automated tests:** Unit tests live beside source files, shared fixtures in `src/test/`, and route/page tests at the root of `src/`, covering data contracts, filters, loaders, preferences, and rendered states. Add or update tests when changing behavior.
* **Browser QA checklist:** Direct-load and reload `/team/:slug`, test PDF download and print layout, share a filtered `/projects` URL and test browser back/forward navigation, follow author links from blog posts to résumés, verify the 404 page and mobile menu, and confirm language/theme persistence across reloads.

## Team contributions

<details>
<summary>View contributions by pull request</summary>

| PR | Contributor | Changes |
| --- | --- | --- |
| [#5](https://github.com/mosaiq-hq/mosaic-portfolio/pull/5) | Alireza Arabshahi | Initial React and TypeScript project scaffold. |
| [#10](https://github.com/mosaiq-hq/mosaic-portfolio/pull/10) | Alireza Arabshahi | Docker, Nginx, GitHub Actions, and automated deployment setup. |
| [#11](https://github.com/mosaiq-hq/mosaic-portfolio/pull/11) | Baran Sheikhestani | Shared design tokens, light/dark themes, and base layout foundations. |
| [#12](https://github.com/mosaiq-hq/mosaic-portfolio/pull/12) | Baran Sheikhestani | Localization, RTL/LTR support, and core page layouts. |
| [#13](https://github.com/mosaiq-hq/mosaic-portfolio/pull/13) | Alireza Arabshahi | Bilingual data models and initial slug-based routes. |
| [#15](https://github.com/mosaiq-hq/mosaic-portfolio/pull/15) | Alireza Arabshahi | Route loaders, URL-backed project filters, and repository structure refinements. |
| [#24](https://github.com/mosaiq-hq/mosaic-portfolio/pull/24) | Alireza Arabshahi | Project filter validation, regression coverage, and README updates. |
| [#25](https://github.com/mosaiq-hq/mosaic-portfolio/pull/25) | Alireza Arabshahi | Initial pixel-art intro implementation. |
| [#29](https://github.com/mosaiq-hq/mosaic-portfolio/pull/29) | Alireza Arabshahi | Full-width home page hero panorama across themes. |
| [#30](https://github.com/mosaiq-hq/mosaic-portfolio/pull/30) | Alireza Arabshahi | Bilingual blog foundations and initial post content. |
| [#31](https://github.com/mosaiq-hq/mosaic-portfolio/pull/31) | Baran Sheikhestani & Alireza Arabshahi | Apartment intro concept, artwork alignment, and transition implementation. |
| [#34](https://github.com/mosaiq-hq/mosaic-portfolio/pull/34) | Alireza Arabshahi | Markdown article sources, FilmCheck showcase, and delivery tests. |
| [#35](https://github.com/mosaiq-hq/mosaic-portfolio/pull/35) | Baran Sheikhestani | Command palette search, shortcuts, navigation, and theme/language controls. |
| [#39](https://github.com/mosaiq-hq/mosaic-portfolio/pull/39) | Alireza Arabshahi | Branding polish and mobile intro adjustments. |
| [#40](https://github.com/mosaiq-hq/mosaic-portfolio/pull/40) | Baran Sheikhestani | Team availability data, URL filter, and related tests. |
| [#41](https://github.com/mosaiq-hq/mosaic-portfolio/pull/41) | Baran Sheikhestani | Intro QA fixes and compatibility refinements. |
| [#42](https://github.com/mosaiq-hq/mosaic-portfolio/pull/42) | Alireza Arabshahi | Availability badges on team cards and résumés plus filter UI. |
| [#44](https://github.com/mosaiq-hq/mosaic-portfolio/pull/44) | Alireza Arabshahi | Theme-specific intro videos and posters, featured home articles, Persian search normalization, and CI format checks. |
| [#45](https://github.com/mosaiq-hq/mosaic-portfolio/pull/45) | Baran Sheikhestani | Printable résumé styles and controls alongside PDF downloads. |
| [#49](https://github.com/mosaiq-hq/mosaic-portfolio/pull/49) | Baran Sheikhestani | Responsive artwork and layouts, motion polish, asset loading/layout stability, and localized metadata. |
| [#50](https://github.com/mosaiq-hq/mosaic-portfolio/pull/50) | Alireza Arabshahi | Bilingual article and illustration updates, About artwork, responsive nav/footer, project search hint, intro curtain simplification, and docs updates. |

* **Articles:** Alireza authored the bootcamp, two-person team, and intro animation articles; Baran authored the color palette and design-to-code articles. Bylines link to each author’s résumé.

</details>

See [AI-USAGE.md](AI-USAGE.md) for AI-assisted changes and verification notes.
