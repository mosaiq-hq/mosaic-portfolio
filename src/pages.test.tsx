import { createMemoryHistory, createRouter, RouterProvider } from '@tanstack/react-router'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test, vi } from 'vitest'
import { LanguageContext } from './context/language'
import { ThemeContext } from './context/theme'
import { sampleMember, samplePost } from './data/fixtures'
import { members } from './data/members'
import { posts } from './data/posts'
import { mosaicProjectSlug, projects } from './data/projects'
import type { ProjectFilters } from './data/types'
import { formatDate } from './lib/formatDate'
import { readingMinutes } from './lib/readingTime'
import { getMember, getProject, membersOf, postsBy, projectsOf, publishedPosts } from './lib/relations'
import { routeTree } from './routeTree.gen'

async function renderRoute(pathname: string, projectFilters?: ProjectFilters) {
  const history = createMemoryHistory({ initialEntries: [pathname] })
  if (projectFilters) history.replace(pathname, { projectFilters })

  const router = createRouter({
    routeTree,
    history,
  })

  await router.load()

  return renderRouter(router)
}

test('exposes the localized command palette and existing content from the header', async () => {
  const markup = await renderRoute('/projects')
  const dialog = markup.match(/<dialog.*?<\/dialog>/)?.[0]

  const trigger = markup.match(/<button\b[^>]*aria-label="پالت فرمان"[^>]*>/)?.[0]
  const search = dialog?.match(/<input\b[^>]*aria-label="جست‌وجوی فرمان‌ها"[^>]*>/)?.[0]

  expect(trigger).toContain('aria-haspopup="dialog"')
  expect(trigger).toContain('aria-keyshortcuts="Control+K Meta+K"')
  expect(search).toContain('role="combobox"')
  for (const label of [projects[0].title.fa, publishedPosts[0].title.fa, members[0].name.fa]) {
    expect(dialog).toContain(label)
  }
})

function renderRouter(router: ReturnType<typeof createRouter<typeof routeTree>>) {
  return renderToStaticMarkup(
    <ThemeContext.Provider value={{ theme: 'light', toggleTheme() {} }}>
      <LanguageContext.Provider value={{ language: 'fa', setLanguage() {} }}>
        <RouterProvider router={router} />
      </LanguageContext.Provider>
    </ThemeContext.Provider>,
  )
}

test('renders URL filters and the matching project in the public listing', async () => {
  const markup = await renderRoute('/projects?q=shard&member=alireza&tag=ecommerce')

  expect(markup).toContain('type="search" value="shard"')
  expect(markup).toContain('<option value="alireza" selected="">علیرضا عربشاهی</option>')
  expect(markup).not.toContain('value="demo"')
  expect(markup).toContain('href="/projects/shard-market"')
  expect(markup).not.toContain('href="/projects/mosaic-portfolio"')
})

test('shows an empty state when no project matches the search', async () => {
  const markup = await renderRoute('/projects?q=no-matching-project')
  const emptyState = markup.indexOf('پروژه‌ای پیدا نشد')

  expect(emptyState).toBeGreaterThanOrEqual(0)
  expect(markup.slice(emptyState)).toContain('پاک کردن فیلترها')
  expect(markup).not.toContain('href="/projects/')
})

test('returns from project details to the originating filters or to the unfiltered list', async () => {
  const pathname = '/projects/shard-market'
  const filters = { q: 'shard', member: 'alireza', tag: 'ecommerce' }
  const fromListing = await renderRoute(pathname, filters)
  const direct = await renderRoute(pathname)

  const returnQuery = fromListing.match(/href="\/projects\?([^"]+)"[^>]*>بازگشت به پروژه‌ها<\/a>/)?.[1]
  const params = new URLSearchParams(returnQuery?.replaceAll('&amp;', '&'))
  const actualFilters: Record<string, string> = {}
  params.forEach((value, key) => {
    actualFilters[key] = value
  })

  expect(actualFilters).toEqual(filters)
  expect(direct).toMatch(/href="\/projects"[^>]*>بازگشت به پروژه‌ها<\/a>/)
})

test('keeps only valid project filters when returning from a listing card', async () => {
  const history = createMemoryHistory({
    initialEntries: ['/projects?q=&member=alireza&tag=x&tag=y&extra=1'],
  })
  const router = createRouter({ routeTree, history, isServer: false, origin: 'http://localhost' })
  await router.load()

  const startTransition = router.startTransition
  const buildLocation = vi.spyOn(router, 'buildLocation')
  renderRouter(router)
  // Follow the card link without waiting for RouterProvider's DOM effects.
  router.startTransition = startTransition
  const card = buildLocation.mock.results.find((result) =>
    result.type === 'return' && result.value.pathname === '/projects/shard-market',
  )?.value
  if (!card) throw new Error('Shard Market card link did not render')

  await router.commitLocation(card)

  expect(renderRouter(router)).toMatch(
    /href="\/projects\?member=alireza"[^>]*>بازگشت به پروژه‌ها<\/a>/,
  )
})

test('places the hero before the team and renders each portrait once', async () => {
  const markup = await renderRoute('/')
  const team = markup.indexOf('<section aria-labelledby="home-team">')
  const hero = markup.indexOf('قطعه‌های متفاوت،')
  expect(team).toBeGreaterThanOrEqual(0)
  expect(hero).toBeGreaterThanOrEqual(0)
  expect(team).toBeGreaterThan(hero)
  for (const { slug } of members) {
    expect(markup.match(new RegExp('data-member-portrait="' + slug + '"', 'g'))).toHaveLength(1)
  }
})

test('links Homepage and Footer content to the shared public profiles and projects', async () => {
  const markup = await renderRoute('/')
  const main = markup.match(/<main\b[\s\S]*?<\/main>/)?.[0]
  const footer = markup.match(/<footer\b[\s\S]*?<\/footer>/)?.[0]

  for (const { slug, name, contact } of members) {
    expect(main).toContain(`href="/team/${slug}"`)
    expect(main).toContain(name.fa)
    expect(footer).toContain(name.fa)
    for (const href of [contact?.email && `mailto:${contact.email}`, contact?.githubUrl, contact?.linkedinUrl]) {
      if (href) {
        expect(main).toContain(`href="${href}"`)
        expect(footer).toContain(`href="${href}"`)
      }
    }
  }

  const projectLinks = Array.from(main?.matchAll(/href="\/projects\/([^"]+)"/g) ?? [], (match) => match[1])
  expect(projectLinks).toEqual(projects.filter((project) => project.featured).map((project) => project.slug))
  const repository = getProject(mosaicProjectSlug)?.repositoryUrl
  expect(repository).toBeDefined()
  expect(footer).toContain(`href="${repository}"`)
  expect(main).not.toContain(`href="/blog/${samplePost.slug}"`)
  expect(markup).not.toContain('sara@example.com')
})

test('links every team member to their résumé from the team listing', async () => {
  const markup = await renderRoute('/team')
  const main = markup.match(/<main\b[\s\S]*?<\/main>/)?.[0]

  for (const { slug, name } of members) {
    expect(main).toContain(name.fa)
    expect(main).toContain(`href="/team/${slug}"`)
  }
})

test('lists each published article with its author and date and excludes drafts', async () => {
  const markup = await renderRoute('/blog')
  const main = markup.match(/<main\b[\s\S]*?<\/main>/)?.[0]
  const cards = main?.match(/<li><div[\s\S]*?<\/div><\/li>/g) ?? []
  const published = posts.filter((post) => post.status === 'published')

  expect(cards).toHaveLength(published.length)

  for (const post of published) {
    const author = getMember(post.authorSlug)
    const card = cards.find((entry) => entry.includes(`href="/blog/${post.slug}"`))

    if (!author) throw new Error('Missing author for ' + post.slug)
    expect(card).toContain(`<bdi>${author.name.fa}</bdi>`)
    expect(card).toContain(`<bdi>${formatDate(post.publishedAt, 'fa')}</bdi>`)
    expect(card).toContain(`<time dateTime="${post.publishedAt}"`)
    const heading = card?.match(/<h3\b[^>]*><a\b[^>]*>[\s\S]*?<\/a><\/h3>/)?.[0]
    expect(heading).toContain(`href="/blog/${post.slug}"`)
    expect(heading).toContain(`>${post.title.fa}</a>`)
  }

  for (const draft of [samplePost, ...posts.filter((post) => post.status === 'draft')]) {
    expect(markup).not.toContain(`href="/blog/${draft.slug}"`)
  }
})

test('lists blog links in published post order', async () => {
  const markup = await renderRoute('/blog')
  const articleLinks = Array.from(markup.matchAll(/href="\/blog\/([^"]+)"/g), (match) => match[1])

  expect(articleLinks).toEqual(publishedPosts.map((post) => post.slug))
})

test('previews the featured and color palette articles with their authors and dates on the home page', async () => {
  const post = publishedPosts.find((post) => post.featured) ?? publishedPosts[0]
  const markup = await renderRoute('/')
  const articleLinks = Array.from(markup.matchAll(/href="\/blog\/([^"]+)"/g), (match) => match[1])

  expect(articleLinks).toEqual([post.slug, 'mosaic-color-palette'])

  for (const slug of articleLinks) {
    const article = publishedPosts.find((post) => post.slug === slug)
    if (!article) throw new Error('Missing published article for ' + slug)
    const author = getMember(article.authorSlug)
    if (!author) throw new Error('Missing author for ' + slug)

    const preview = markup.split(`href="/blog/${slug}"`)[1]?.split('</div>')[0]
    expect(preview).toContain(`<bdi>${author.name.fa}</bdi>`)
    expect(preview).toContain(`<time dateTime="${article.publishedAt}"><bdi>${formatDate(article.publishedAt, 'fa')}</bdi></time>`)
  }
})

test('shows article tags, localized reading time, and only other published posts in details', async () => {
  const [first, second] = publishedPosts
  const list = await renderRoute('/blog')
  expect(list).toContain(`<bdi lang="en">${first.tags[0]}</bdi>`)

  const details = await renderRoute(`/blog/${first.slug}`)
  const related = details.match(/<section aria-labelledby="other-posts"[\s\S]*?<\/section>/)?.[0]
  expect(details).toContain(`حدود ${readingMinutes(first.body.fa).toLocaleString('fa')} دقیقه`)
  expect(details).toContain(`href="/team/${first.authorSlug}"`)
  expect(related).toContain(`href="/blog/${second.slug}"`)
  expect(related).not.toContain(`href="/blog/${first.slug}"`)
  expect(related).not.toContain(samplePost.slug)
})

test('renders three article paragraphs and escapes script text', async () => {
  const body = 'first\n\nsecond\n\n<script>alert(1)</script>'
  publishedPosts.push({
    ...publishedPosts[0],
    slug: 'paragraph-test',
    body: { fa: body, en: body },
  })

  try {
    const markup = await renderRoute('/blog/paragraph-test')
    const prose = markup.match(/<div class="[^"]*prose[^"]*">([\s\S]*?)<\/div>/)?.[1]
    expect(prose?.match(/<p>[\s\S]*?<\/p>/g)).toEqual([
      '<p>first</p>',
      '<p>second</p>',
      '<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>',
    ])
    expect(markup).not.toContain('<script')
  } finally {
    publishedPosts.pop()
  }
})

test.each(projects)('renders the project details and available links for $slug', async (project) => {
  const markup = await renderRoute(`/projects/${project.slug}`)

  expect(markup).toContain(`<h1>${project.title.fa}</h1>`)
  expect(markup).toContain('<h2>فناوری‌ها و ابزارها</h2>')
  const makers = membersOf(project).map((member) => member.slug)
  if (makers.length) expect(markup).toContain('<h2>سازندگان پروژه</h2>')
  const resumeLinks = Array.from(markup.matchAll(/href="\/team\/([^"]+)"/g), (match) => match[1])
  expect(resumeLinks).toEqual(makers)

  if (project.liveUrl) expect(markup).toContain(`href="${project.liveUrl}">مشاهده سایت</a>`)
  else expect(markup).not.toContain('مشاهده سایت')

  if (project.repositoryUrl) expect(markup).toContain(`href="${project.repositoryUrl}">کد منبع</a>`)
  else expect(markup).not.toContain('کد منبع')
})

test.each(members)('renders the shared résumé for $slug', async (member) => {
  const markup = await renderRoute(`/team/${member.slug}`)

  expect(markup).toContain(`<h1>${member.name.fa}</h1>`)
  expect(markup).toContain(member.bio.fa)
  const downloadLink = markup.match(/<a\b[^>]*>/g)?.find((link) =>
    link.includes(`href="/${member.resumePdfUrl}"`),
  )
  expect(downloadLink).toContain('download=""')

  const projectLinks = Array.from(markup.matchAll(/href="\/projects\/([^"]+)"/g), (match) => match[1])
  const expectedProjects = projectsOf(member.slug).map((project) => project.slug)
  expect(projectLinks).toEqual(expectedProjects)
  if (expectedProjects.length) expect(markup).toContain('مشاهده پروژه')
  else expect(markup).toContain('هنوز پروژه‌ای ثبت نشده است.')

  const postLinks = Array.from(markup.matchAll(/href="\/blog\/([^"]+)"/g), (match) => match[1])
  const expectedPosts = postsBy(member.slug).map((post) => post.slug)
  expect(postLinks).toEqual(expectedPosts)
  if (!expectedPosts.length) expect(markup).toContain('هنوز مقاله‌ای ثبت نشده است.')
})

test.each([
  '/team/missing', '/projects/missing', '/blog/missing', '/missing-page',
  `/team/${sampleMember.slug}`, `/blog/${samplePost.slug}`,
])('renders the root layout and a 404 for %s', async (pathname) => {
  const markup = await renderRoute(pathname)
  const main = markup.match(/<main\b[\s\S]*?<\/main>/)?.[0]

  expect(markup).toContain('<header')
  expect(main).toMatch(/<h1>.*۴۰۴: صفحه پیدا نشد\. .*یک قطعه گمشده\.<\/h1>/)
  expect(main).toMatch(/<img[^>]*light-404[^>]*alt=""/)
  expect(main).toMatch(/href="\/"[^>]*>بازگشت به خانه<\/a>/)
  expect(main).toMatch(/href="\/projects"[^>]*>مشاهده پروژه‌ها<\/a>/)
  expect(markup).toContain('<footer')
})
