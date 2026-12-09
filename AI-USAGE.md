# AI Usage

Each entry lists the contributor where recorded, the AI tool, the change, and how it was checked.

## Changes merged into `main`

- Alireza Arabshahi | Codex | Set up the project and added sample routes | Checked: route review
- Alireza Arabshahi | Codex | Configured Docker, Nginx, GitHub Actions, and Vercel | Checked: local testing, deployment link
- Baran Sheikhestani | Codex | Added shared design tokens, themes, and layout | Checked: browser, tests, build
- Alireza Arabshahi | Codex | Refined navigation, CSS, and bilingual cards after review | Checked: change review
- Alireza Arabshahi | Codex | Added bilingual data and slug-based routes | Checked: tests, build
- Alireza Arabshahi (history fix with Baran) | Codex | Added URL filters and loaders and fixed browser history | Checked: tests
- Baran Sheikhestani | ChatGPT + Codex | Designed illustration, typography, and the Bento homepage | Checked: browser, tests, build
- Baran Sheikhestani | Codex | Built bilingual profiles with PDF downloads and print styles | Checked: browser, tests
- Baran Sheikhestani | Codex | Added project filters and details, blog templates, and a 404 page | Checked: tests
- Alireza Arabshahi | Codex | Preserved project filters, localized tab titles, and hid sample routes | Checked: tests, build
- Alireza Arabshahi | Codex | Separated data from functions and simplified CSS | Checked: tests
- Alireza Arabshahi | Codex + ImageGen | Redesigned the full-width hero with panoramas for both themes | Checked: tests, build
- Alireza Arabshahi | Codex | Added a pixel-art intro with camera zoom and a mosaic transition | Checked: tests
- Alireza Arabshahi | Codex + ImageGen | Added five bilingual posts with covers and homepage previews | Checked: change review, browser, tests

## Changes logged outside `main`

- Baran Sheikhestani | Codex | Validated filters on return navigation and added a regression test (closed) | Checked: tests, browser
- Baran Sheikhestani | Codex + media generation tools | Added a skippable WebM/MP4 intro (open) | Checked: tests, Chromium (Safari and Firefox pending)
- Alireza Arabshahi | Codex | Added Markdown rendering, article links, and preference and search tests (open) | Checked: browser, lint, tests, build
- Alireza Arabshahi | Codex + ImageGen | Added a bilingual FilmCheck showcase and WebP cover (open) | Checked: tests
- Codex | Simplified article cards with a horizontal container-query layout (pending review) | Checked: browser, lint, tests, build
- Codex | Added filter, resume, author, and CI checks for bootcamp delivery (pending review) | Checked: lint, tests, build
- Baran Sheikhestani | ChatGPT + Codex | Drafted and translated the Mosaic color palette article (ready for review) | Checked: tests, build
- Baran Sheikhestani | ChatGPT + Codex | Drafted and translated the From Design to Code article (ready for review) | Checked: lint, tests, build
- Alireza Arabshahi and Baran Sheikhestani | Codex + ImageGen | Built the apartment intro with CSS timing, window blackout, and AVIF images | Checked: tests, build, Chromium (team review and phone testing pending)
- Baran Sheikhestani | Codex | Added command palette search, shortcuts, navigation, and theme and language controls (ready for review) | Checked: browser, lint, tests, build
- Baran Sheikhestani | Codex | Added member availability data and a URL filter, phases 1 and 2 (#37) | Checked: browser, lint, tests, build
- Codex | Fixed the repository link and limited intro zoom in final QA (#20) | Checked: browser, Safari, lint, tests, build
- Codex | Drafted the bilingual bootcamp article, summaries, and highlighted excerpts (local draft) | Checked: lint, tests, build (English spellings pending review)
- Alireza Arabshahi | Codex | Added a bilingual availability badge, URL filter, and forced-colors focus styles (#37, ready for local review) | Checked: browser, lint, tests, build
- Codex | Linked the feature document, issue, and PRs in the README | Checked: Git
- Codex | Made the intro zoom calculation compatible with Safari 18 | Checked: browser, lint, tests, build
- Codex | Linked blog post titles with one tab stop per card | Checked: browser, lint, tests, build
- Codex | Condensed the homepage article preview with a thumbnail and short summary | Checked: browser, lint, tests, build
- Codex | Added two homepage posts with authors, dates, and short summaries | Checked: browser, lint, tests, build
- Codex | Recorded the intro blackout and encoded it as WebM/MP4 (local draft) | Checked: lint, tests, build (visual comparison and Lighthouse pending)
- Codex | Removed unused AVIFs and adjusted the playback timeout | Checked: lint, tests, build
- Codex | Compressed both intro themes and added a WebP poster | Checked: browser, lint, tests, build
- Codex | Separated command palette copy, icons, and grouping logic (ready for local review) | Checked: browser, lint, tests, build
- Codex | Stabilized tests with isolated fixtures and public router navigation (ready for local review) | Checked: browser, lint, tests, build
- Codex | Extracted a pure Markdown parser and rendered its output in PostBody | Checked: lint, tests, build
- Codex | Selected two homepage posts using featuredOnHome | Checked: lint, tests, build
- Codex | Reused command palette normalization for Persian project search | Checked: lint, tests, build
- Codex | Validated the available filter in memberFilters | Checked: lint, tests, build
- Codex | Styled a compact availability badge for team cards and resumes | Checked: browser, lint, tests, build
- Codex | Shared locale formatting and theme-toggle labels | Checked: lint, tests, build
- Codex | Moved shared test fixtures to src/test | Checked: lint, tests, build, reference check
- Codex | Reused router-validated project filters | Checked: lint, tests, build
- Codex | Hid two unfinished posts from public listings | Checked: lint, tests, build
- Codex | Added format:check to GitHub Actions | Checked: lint, tests, build, format
- Codex | Excluded README.md and AI-USAGE.md from Prettier | Checked: format, exclusion check
- Codex | Updated contributor credits, PR status, and article and CI guidance | Checked: lint, tests, build, format, Git
- Codex | Added HTML descriptions and lazy-loaded images | Checked: lint, tests, build, format
- Codex | Adjusted zoom framing, fallback playback, and the palette selection indicator | Checked: browser, tests
- Codex | Preloaded the intro poster based on the active theme | Checked: browser
- Codex | Added responsive 400-pixel WebP portraits | Checked: browser, lint, tests, build
- Codex | Adjusted homepage image priorities and enabled route code splitting | Checked: build (Lighthouse pending)
- Codex | Added 720-pixel mobile videos and a responsive hero image | Checked: browser, lint, tests, build
- Codex | Kept mobile assets and removed manual priorities and preloading after performance review | Checked: browser, Lighthouse
- Codex | Simplified responsive image sizes and video sources | Checked: browser, lint, tests, build
- Codex | Completed the two-person team article with bilingual text, images, and a captioned diagram | Checked: browser, lint, tests, build, Git
- Codex | Simplified inline images to one image and an optional caption per block | Checked: browser, lint, tests, build
- Codex | Added a test for rendering an image without a caption | Checked: lint, tests, build
- Baran Sheikhestani | Codex | Styled printable resumes and adjusted PDF pagination (ready for review) | Checked: browser, lint, tests, build
- Baran Sheikhestani | Codex | Refined the article and contact layout and card and link motion in phase 1 (ready for review) | Checked: browser, Safari, lint, tests, build, dimensions
- Baran Sheikhestani | Codex | Added line icons for email, GitHub, and LinkedIn (ready for review) | Checked: browser, lint, tests, build
- Baran Sheikhestani | Codex | Added decorative images, bilingual banners, and footer icons in phase 2 (ready for review) | Checked: browser, lint, tests, build
- Baran Sheikhestani | Codex | Updated metadata, responsive images, and article loading for production | Checked: browser, Lighthouse, build
- Codex | Resolved merge conflicts while keeping both branches' logs and print tests | Checked: lint, tests, build, format
- Codex | Replaced the First Commit draft with the bilingual intro animation article | Checked: lint, tests, build, format
- Codex | Revised the origin story and closing line of the intro animation article | Checked: headings and closing line placement in both files
- Codex | Updated the opening question in both languages | Checked: text in both languages
- Codex | Rewrote the article introduction with the author's text and English translation | Checked: introduction and transition in both languages
- Codex + ImageGen | Created the two-window cover and moved the original poster into the article | Checked: lint, tests, build
- Codex + ImageGen | Matched the animation cover characters' poses to the reference | Checked: build, dimensions
- Codex | Added a WebP image of both teammates at the start of the animation article | Checked: lint, tests, build, dimensions
- Codex | Added three early animation mockups with bilingual captions | Checked: lint, tests, build
- Codex | Updated the inspiration story, added three video stills, and moved the mockups | Checked: lint, tests, build
- Codex | Limited the inspiration stills to 208 pixels wide | Checked: browser, lint, tests, build
- Codex | Placed the final day and night views side by side with bilingual captions | Checked: image placement and captions
- Codex | Rewrote the animation article ending around “Two Lit Windows” | Checked: ending in both languages
- Codex | Documented Baran's contributions to the animation design and mobile layout | Checked: section text and placement in both languages
- Codex | Moved the two-window story after the inspiration video | Checked: section order in both languages
- Codex | Updated the opening question and closing line of the Mosaic introduction | Checked: introduction in both languages
- Codex + ImageGen | Made five blog covers transparent and improved the seesaw's contrast | Checked: browser, lint, tests, build, transparency
- Codex + ImageGen | Enlarged the window and seesaw artwork in their covers | Checked: build
- Codex + ImageGen | Tried a transparent pixel-art cover with a window at night | Checked: build
- Codex + ImageGen | Redesigned the bootcamp win cover to match the animation's pixel-art portraits | Checked: build, transparency
- Codex + ImageGen | Created a night cover featuring the central building and two lit windows | Checked: build, transparency
- Codex | Enlarged featured blog covers and sorted posts by publication date | Checked: browser, lint, tests, build
- Codex | Matched each blog card's color to its article header | Checked: browser, lint, tests, build
- Codex + ImageGen | Restored “LESS is MORE” on the two-person team cover | Checked: build, dimensions
- Codex | Moved the team image to the end of “Two Lit Windows” | Checked: image placement in both languages
- Codex | Moved the early mockups before the final views | Checked: order of the four images
- Codex | Changed “We came first” to “We won” in the bootcamp article | Checked: wording in both languages
- Codex | Added authors, dates, and article colors to profile post cards | Checked: lint, tests, build
- Codex | Arranged profile post cards in one column of full-width horizontal cards | Checked: browser, lint, tests, build
- Codex | Linked article titles in printed profiles | Checked: browser, lint, tests, build
- Codex | Corrected reading time and documented PR #44 status in the README | Checked: lint, tests, build, format, Git
- Codex | Reserved hero space on mobile while the intro plays | Checked: Lighthouse, lint, tests, build
- Codex | Updated the animation article with the author's text, translation, and eight images | Checked: lint, tests, build
- Codex + ImageGen | Increased spacing between the characters on the bootcamp cover | Checked: image, dimensions, transparency, lint, tests, build
- Codex + ImageGen | Increased the bootcamp cover character spacing again | Checked: lint, tests, build, transparency, dimensions
- Codex + ImageGen | Replaced the shared laptop with two laptops on the bootcamp cover | Checked: lint, tests, build, transparency, dimensions
- Codex + ImageGen | Matched the MacBook sizes and recreated Baran's hand pose | Checked: lint, tests, build, transparency, dimensions
- Codex + ImageGen | Matched Baran's pixel-art likeness and removed the laptop logos | Checked: lint, tests, build, transparency, dimensions
- Codex + ImageGen | Adjusted Alireza's shoulders, torso, and sleeve on the bootcamp cover | Checked: lint, tests, build, transparency, dimensions
- Codex + ImageGen | Restored the earlier torso proportions and refined the sleeve | Checked: transparency, dimensions
- Codex + ImageGen | Restored the original cover poses with two unbranded laptops | Checked: transparency, dimensions
- Codex + ImageGen | Restored the wider spacing and Baran's two-handed typing pose | Checked: transparency, dimensions
- Codex + ImageGen | Slightly increased character spacing in the approved bootcamp cover | Checked: transparency, dimensions
- Codex | Updated the bootcamp acknowledgments for Baran and the classmates | Checked: change review
- Codex + ImageGen | Matched Baran's face and hand pose to the bootcamp cover reference | Checked: transparency, dimensions
- Codex + ImageGen | Trialed a group image and removed it from both bootcamp article versions | Checked: lint, tests, build
- Codex + ImageGen | Reduced the difference in torso widths on the bootcamp cover | Checked: transparency, dimensions
- Codex + ImageGen | Refined the outline of Baran's clothing using the attached cover | Checked: transparency, dimensions
- Codex + ImageGen | Adjusted Baran's waistline on the bootcamp cover | Checked: transparency, dimensions
- Codex + ImageGen | Refined Baran's waist and side silhouette on the bootcamp cover | Checked: transparency, dimensions
- Codex | Restored the attached bootcamp cover as WebP | Checked: transparency, dimensions
- Codex + ImageGen | Combined the reference pose with the current bootcamp cover layout | Checked: transparency, dimensions
- Codex + ImageGen | Added a red bracelet to Baran's left wrist | Checked: transparency, dimensions
- Codex | Rewrote “Two Lit Windows” with the author's ending and English translation | Checked: text and closing image placement in both languages
- Codex | Updated the animation article ending and English translation | Checked: text and closing image placement
- Codex | Changed the two-person team article title to say “was more productive” | Checked: title in shared article data
- Codex + ImageGen | Separated the lower strands of Baran's hair to match the cover reference | Checked: transparency, dimensions
- Codex | Kept both AI logs when merging main into the article-update branch | Checked: lint, tests, build (PostCSS warning)

### PR #44 integration with the visual polish branch

- Baran Sheikhestani | Codex | Integrated the intro video, article rendering, and visual polish from PR #44 | Checked: browser, Lighthouse, lint, tests, build, format

### Visual polish after PR #49

- Codex | Adjusted card hover motion and reduced the magazine banner on mobile | Checked: browser
- Codex + ImageGen | Added a pencil illustration of four tiles to the responsive About Mosaic card | Checked: browser, lint, tests, build, dimensions
- Codex | Adjusted the footer wave, contact icons, card links, and mobile banners | Checked: browser, lint, tests, build
- Codex | Kept mobile navigation through 48rem and desktop links on one line | Checked: browser, lint, tests, build, format
- Codex | Added a shared image at its original dimensions to the color palette article | Checked: browser
- Codex | Added a responsive image to the From Design to Code article | Checked: browser
- Codex | Restored the footer wave across all pages | Checked: browser, lint, tests, build, format
- Codex | Added readable bilingual guidance to the project search input | Checked: appearance, contrast, search, and filter reset across both languages, themes, and widths

### English README and demo

- Codex | Updated the README using recent PRs, added the live site link, and captured the local home page with Playwright | Checked: PR status, screenshot, format, lint, 119 tests, and production build

- Codex | Cross-checked the README against the current folder layout, article parser, search filters, and Node requirements | Checked: source, lockfile, CI configuration, format, lint, 119 tests, and production build

### Intro and hero simplification

- Codex | Removed the measured hero transition, kept the scrollbar gutter stable, and consolidated the video timeouts | Checked: desktop and mobile playback, skip, reduced motion, stalled video, desktop layout stability, format, lint, 119 tests, and build

- Codex | Restored the desktop hero curtain with CSS Grid and the existing intro state | Checked: natural playback, skip, narrow layout, reduced motion, format, lint, 119 tests, and build

### Logging rules

- Log each change made with AI assistance.
- Keep passwords, tokens, and `.env` files out of chats.
