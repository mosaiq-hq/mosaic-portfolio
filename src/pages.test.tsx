import {
  createMemoryHistory,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test, vi } from 'vitest'
import { LanguageContext } from './context/language'
import { ThemeContext } from './context/theme'
import { sampleMember, samplePost } from './test/fixtures'
import { members } from './data/members'
import { posts } from './data/posts'
import { mosaicProjectSlug, projects } from './data/projects'
import type { Language, ProjectFilters } from './data/types'
import { formatDate } from './lib/formatDate'
import * as articleText from './lib/articleText'
import { validateProjectFilters } from './lib/projectFilters'
import { readingMinutes } from './lib/readingTime'
import {
  getMember,
  getProject,
  membersOf,
  postsBy,
  projectsOf,
  publishedPosts,
} from './lib/relations'
import { routeTree } from './routeTree.gen'

vi.mock('./data/posts', async (importOriginal) => {
  const { posts } = await importOriginal<typeof import('./data/posts')>()
  const { samplePost } = await import('./test/fixtures')
  return { posts: [...posts, samplePost] }
})

async function renderRoute(
  pathname: string,
  projectFilters?: ProjectFilters,
  language?: Language,
) {
  const history = createMemoryHistory({ initialEntries: [pathname] })
  if (projectFilters) history.replace(pathname, { projectFilters })

  const router = createRouter({
    routeTree,
    history,
  })

  await router.load()

  return renderRouter(router, language)
}

test('exposes the localized command palette and existing content from the header', async () => {
  const markup = await renderRoute('/projects')
  const dialog = markup.match(/<dialog.*?<\/dialog>/)?.[0]

  const trigger = markup.match(
    /<button\b[^>]*aria-label="پالت فرمان"[^>]*>/,
  )?.[0]
  const search = dialog?.match(
    /<input\b[^>]*aria-label="جست‌وجوی فرمان‌ها"[^>]*>/,
  )?.[0]

  expect(trigger).toContain('aria-haspopup="dialog"')
  expect(trigger).toContain('aria-keyshortcuts="Control+K Meta+K"')
  expect(search).toContain('role="combobox"')
  for (const label of [
    projects[0].title.fa,
    publishedPosts[0].title.fa,
    members[0].name.fa,
  ]) {
    expect(dialog).toContain(label)
  }
})

function renderRouter(
  router: ReturnType<typeof createRouter<typeof routeTree>>,
  language: Language = 'fa',
) {
  return renderToStaticMarkup(
    <ThemeContext.Provider value={{ theme: 'light', toggleTheme() {} }}>
      <LanguageContext.Provider value={{ language, setLanguage() {} }}>
        <RouterProvider router={router} />
      </LanguageContext.Provider>
    </ThemeContext.Provider>,
  )
}

test('shows the search query and selected member from the URL', async () => {
  const markup = await renderRoute(
    '/projects?q=shard&member=alireza&tag=ecommerce',
  )

  expect(markup).toContain('value="shard"')
  const memberOption = markup.match(/<option\b[^>]* value="alireza"[^>]*>/)?.[0]
  expect(memberOption).toContain('selected=""')
  expect(markup).not.toContain('value="demo"')
})

test('lists only projects by the selected member', async () => {
  const markup = await renderRoute('/projects?member=alireza')
  const projectLinks = Array.from(
    markup.matchAll(/href="\/projects\/([^"]+)"/g),
    (match) => match[1],
  )

  expect(projectLinks).toEqual([
    'shard-market',
    'mosaic-portfolio',
    'filmcheck',
  ])
})

test('lists only the project matching the combined URL filters', async () => {
  const markup = await renderRoute(
    '/projects?q=shard&member=alireza&tag=ecommerce',
  )
  const projectLinks = Array.from(
    markup.matchAll(/href="\/projects\/([^"]+)"/g),
    (match) => match[1],
  )

  expect(projectLinks).toEqual(['shard-market'])
})

test('shows a clear-filters button when no project matches the search', async () => {
  const markup = await renderRoute('/projects?q=no-matching-project')

  expect(markup).not.toContain('href="/projects/')
  expect(markup).toContain('پروژه‌ای پیدا نشد')
  const emptyState = markup.split('پروژه‌ای پیدا نشد')[1]
  expect(emptyState).toContain('>پاک کردن فیلترها</button>')
})

function projectBackHref(markup: string) {
  return markup.match(
    /<a\b[^>]* href="([^"]+)"[^>]*>بازگشت به پروژه‌ها<\/a>/,
  )?.[1]
}

test('preserves the originating filters in the project return link', async () => {
  const filters = { q: 'shard', member: 'alireza', tag: 'ecommerce' }
  const markup = await renderRoute('/projects/shard-market', filters)
  const href = projectBackHref(markup)

  if (!href) throw new Error('Missing project return link')
  const url = new URL(href.replaceAll('&amp;', '&'), 'http://localhost')
  expect(url.pathname).toBe('/projects')
  expect(url.searchParams.size).toBe(Object.keys(filters).length)
  for (const [key, value] of Object.entries(filters)) {
    expect(url.searchParams.get(key)).toBe(value)
  }
})

test('links directly opened project details to the unfiltered listing', async () => {
  const markup = await renderRoute('/projects/shard-market')

  expect(projectBackHref(markup)).toBe('/projects')
})

test('returns only valid filters from a project details visit', async () => {
  const history = createMemoryHistory({
    initialEntries: ['/projects?q=&member=alireza&tag=x&tag=y&extra=1'],
  })
  const router = createRouter({
    routeTree,
    history,
    isServer: false,
    origin: 'http://localhost',
  })
  await router.load()

  const projectFilters = validateProjectFilters(
    router.state.matches.at(-1)?.search ?? {},
  )
  await router.navigate({
    to: '/projects/$slug',
    params: { slug: 'shard-market' },
    state: { projectFilters },
  })
  expect(history.location.pathname).toBe('/projects/shard-market')
  expect(projectBackHref(renderRouter(router))).toBe('/projects?member=alireza')
})

test('places the hero before the team and renders each portrait once', async () => {
  const markup = await renderRoute('/')
  const team = markup.indexOf('<section aria-labelledby="home-team">')
  const hero = markup.indexOf('قطعه‌های متفاوت،')
  expect(team).toBeGreaterThanOrEqual(0)
  expect(hero).toBeGreaterThanOrEqual(0)
  expect(team).toBeGreaterThan(hero)
  for (const { slug } of members) {
    expect(
      markup.match(new RegExp('data-member-portrait="' + slug + '"', 'g')),
    ).toHaveLength(1)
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
    for (const href of [
      contact?.email && `mailto:${contact.email}`,
      contact?.githubUrl,
      contact?.linkedinUrl,
    ]) {
      if (href) {
        expect(main).toContain(`href="${href}"`)
        expect(footer).toContain(`href="${href}"`)
      }
    }
  }

  const projectLinks = Array.from(
    main?.matchAll(/href="\/projects\/([^"]+)"/g) ?? [],
    (match) => match[1],
  )
  expect(projectLinks).toEqual(
    projects
      .filter((project) => project.featured)
      .map((project) => project.slug),
  )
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

test('lists published articles with metadata and the same color as their detail header', async () => {
  const markup = await renderRoute('/blog')
  const main = markup.match(/<main\b[\s\S]*?<\/main>/)?.[0]
  const cards = main?.match(/<li\b[^>]*><div\b[\s\S]*?<\/div><\/li>/g) ?? []
  const published = posts.filter((post) => post.status === 'published')

  expect(cards).toHaveLength(published.length)

  for (const post of published) {
    const author = getMember(post.authorSlug)
    const card = cards.find((entry) =>
      entry.includes(`href="/blog/${post.slug}"`),
    )

    if (!author) throw new Error('Missing author for ' + post.slug)
    const details = await renderRoute(`/blog/${post.slug}`)
    const article = details.match(/<article\b[^>]*>\s*<div\b[^>]*>/)?.[0]
    expect(card).toContain(`data-color="${post.color}"`)
    expect(article).toContain(`data-color="${post.color}"`)
    expect(card).toContain(author.name.fa)
    expect(card).toContain(formatDate(post.publishedAt, 'fa'))
    expect(card).toContain(`dateTime="${post.publishedAt}"`)
    expect(card).toContain(`>${post.title.fa}</a>`)
  }
})

test('excludes draft articles from the public blog listing', async () => {
  const markup = await renderRoute('/blog')

  for (const draft of posts.filter((post) => post.status === 'draft')) {
    expect(markup).not.toContain(draft.title.fa)
    expect(markup).not.toContain(`href="/blog/${draft.slug}"`)
  }
})

test('lists blog links in published post order', async () => {
  const markup = await renderRoute('/blog')
  const articleLinks = Array.from(
    markup.matchAll(/href="\/blog\/([^"]+)"/g),
    (match) => match[1],
  )

  expect(articleLinks).toEqual(publishedPosts.map((post) => post.slug))
})

test('previews the articles selected for the home page with their authors and dates', async () => {
  const markup = await renderRoute('/')
  const articleLinks = Array.from(
    markup.matchAll(/href="\/blog\/([^"]+)"/g),
    (match) => match[1],
  )

  expect(articleLinks).toEqual(['bootcamp-winner', 'mosaic-color-palette'])

  for (const slug of articleLinks) {
    const article = publishedPosts.find((post) => post.slug === slug)
    if (!article) throw new Error('Missing published article for ' + slug)
    const author = getMember(article.authorSlug)
    if (!author) throw new Error('Missing author for ' + slug)

    const preview = markup.split(`href="/blog/${slug}"`)[1]?.split('</div>')[0]
    expect(preview).toContain(author.name.fa)
    expect(preview).toContain(`dateTime="${article.publishedAt}"`)
    expect(preview).toContain(formatDate(article.publishedAt, 'fa'))
  }
})

test('shows article tags in the blog listing', async () => {
  const markup = await renderRoute('/blog')

  expect(markup).toContain(`<bdi lang="en">${publishedPosts[0].tags[0]}</bdi>`)
})

test('renders three article paragraphs and escapes script text', async () => {
  const body = 'first\n\nsecond\n\n<script>alert(1)</script>'
  const article = vi
    .spyOn(articleText, 'loadArticleText')
    .mockResolvedValue({ fa: body, en: body })
  publishedPosts.push({
    ...publishedPosts[0],
    slug: 'paragraph-test',
  })

  try {
    const markup = await renderRoute('/blog/paragraph-test')
    const prose = markup.match(
      /<div class="[^"]*prose[^"]*">([\s\S]*?)<\/div>/,
    )?.[1]
    expect(prose?.match(/<p>[\s\S]*?<\/p>/g)).toEqual([
      '<p>first</p>',
      '<p>second</p>',
      '<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>',
    ])
    expect(markup).not.toContain('<script')
  } finally {
    publishedPosts.pop()
    article.mockRestore()
  }
})

test('shows localized reading time and the author profile in article details', async () => {
  const [post] = publishedPosts
  const markup = await renderRoute(`/blog/${post.slug}`)

  expect(markup).toContain(
    `حدود ${readingMinutes((await articleText.loadArticleText(post.slug)).fa, post.bodyImages).toLocaleString('fa')} دقیقه`,
  )
  expect(markup).toContain(`href="/team/${post.authorSlug}"`)
})

test('links only to other published posts in article details', async () => {
  const [first, second] = publishedPosts
  const details = await renderRoute(`/blog/${first.slug}`)
  const related = details.match(
    /<section aria-labelledby="other-posts"[\s\S]*?<\/section>/,
  )?.[0]

  expect(related).toContain(`href="/blog/${second.slug}"`)
  expect(related).not.toContain(`href="/blog/${first.slug}"`)
  expect(related).not.toContain(samplePost.slug)
})

test.each(projects)(
  'renders the project details and available links for $slug',
  async (project) => {
    const markup = await renderRoute(`/projects/${project.slug}`)

    expect(markup).toContain(`<h1>${project.title.fa}</h1>`)
    expect(markup).toContain('<h2>فناوری‌ها و ابزارها</h2>')
    const makers = membersOf(project).map((member) => member.slug)
    if (makers.length) expect(markup).toContain('<h2>سازندگان پروژه</h2>')
    const resumeLinks = Array.from(
      markup.matchAll(/href="\/team\/([^"]+)"/g),
      (match) => match[1],
    )
    expect(resumeLinks).toEqual(makers)

    if (project.liveUrl)
      expect(markup).toContain(`href="${project.liveUrl}">مشاهده سایت</a>`)
    else expect(markup).not.toContain('مشاهده سایت')

    if (project.repositoryUrl)
      expect(markup).toContain(`href="${project.repositoryUrl}">کد منبع</a>`)
    else expect(markup).not.toContain('کد منبع')
  },
)

test.each(members)('renders the shared résumé for $slug', async (member) => {
  const markup = await renderRoute(`/team/${member.slug}`)

  expect(markup).toContain(`<h1>${member.name.fa}</h1>`)
  expect(markup).toContain(member.bio.fa)
  const downloadLink = markup
    .match(/<a\b[^>]*>/g)
    ?.find((link) => link.includes(`href="/${member.resumePdfUrl}"`))
  expect(downloadLink).toContain('download=""')
  expect(markup).toMatch(
    /<button[^>]*type="button"[^>]*>نسخه چاپی رزومه<\/button>/,
  )

  const englishMarkup = await renderRoute(
    `/team/${member.slug}`,
    undefined,
    'en',
  )
  expect(englishMarkup).toMatch(
    /<button[^>]*type="button"[^>]*>Print résumé<\/button>/,
  )

  const projectLinks = Array.from(
    markup.matchAll(/href="\/projects\/([^"]+)"/g),
    (match) => match[1],
  )
  const expectedProjects = projectsOf(member.slug).map(
    (project) => project.slug,
  )
  expect(projectLinks).toEqual(expectedProjects)
  if (expectedProjects.length) expect(markup).toContain('مشاهده پروژه')
  else expect(markup).toContain('هنوز پروژه‌ای ثبت نشده است.')

  const postLinks = Array.from(
    markup.matchAll(/href="\/blog\/([^"]+)"/g),
    (match) => match[1],
  )
  const expectedPosts = postsBy(member.slug).map((post) => post.slug)
  expect(postLinks).toEqual(expectedPosts)
  if (!expectedPosts.length)
    expect(markup).toContain('هنوز مقاله‌ای ثبت نشده است.')
})

test.each([
  '/team/missing',
  '/projects/missing',
  '/blog/missing',
  '/missing-page',
  `/team/${sampleMember.slug}`,
  `/blog/${samplePost.slug}`,
])('renders the root layout and a 404 for %s', async (pathname) => {
  const markup = await renderRoute(pathname)
  const main = markup.match(/<main\b[\s\S]*?<\/main>/)?.[0]

  expect(markup).toContain('<header')
  expect(main).toContain('۴۰۴: صفحه پیدا نشد.')
  expect(main).toContain('یک قطعه گمشده.')
  const illustration = main?.match(/<img\b[^>]*light-404[^>]*>/)?.[0]
  expect(illustration).toContain('alt=""')
  expect(main).toContain('href="/"')
  expect(main).toContain('بازگشت به خانه')
  expect(main).toContain('href="/projects"')
  expect(main).toContain('مشاهده پروژه‌ها')
  expect(markup).toContain('<footer')
})
