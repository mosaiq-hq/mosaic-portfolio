import { expect, test } from 'vitest'
import { loadArticleText } from '../lib/articleText'
import { sampleMember, samplePost } from '../test/fixtures'
import { members } from './members'
import { posts } from './posts'
import { projects } from './projects'

test.each([...members, sampleMember])(
  'provides boolean availability for $slug',
  ({ available }) => {
    expect(typeof available).toBe('boolean')
  },
)

test('project contributors and post authors resolve to members', () => {
  expect(members.length).toBeGreaterThan(0)
  expect(projects.length).toBeGreaterThan(0)

  const memberSlugs = new Set(members.map((member) => member.slug))
  const contributorSlugs = projects.flatMap((project) => project.memberSlugs)
  const authorSlugs = posts.map((post) => post.authorSlug)

  for (const slug of [...contributorSlugs, ...authorSlugs]) {
    expect(memberSlugs.has(slug)).toBe(true)
  }
})

test('keeps the sample author and article out of public data', () => {
  expect(posts.some((post) => post.slug === samplePost.slug)).toBe(false)
  expect(members.some((member) => member.slug === sampleMember.slug)).toBe(
    false,
  )
})

test('provides at least three published articles with every member represented and at most one featured', () => {
  const published = posts.filter((post) => post.status === 'published')
  const authors = new Set(published.map((post) => post.authorSlug))

  expect(published.length).toBeGreaterThanOrEqual(3)
  expect(authors).toEqual(new Set(members.map((member) => member.slug)))
  expect(published.filter((post) => post.featured).length).toBeLessThanOrEqual(
    1,
  )
})

test.each(posts.filter((post) => post.status === 'published'))(
  'provides article text in both languages without placeholder copy for $slug',
  async ({ slug }) => {
    const body = await loadArticleText(slug)
    expect(body.fa.trim()).not.toBe('')
    expect(body.en.trim()).not.toBe('')
    expect(body.fa).not.toContain('متن کامل مقاله به‌زودی اضافه می‌شود')
    expect(body.en).not.toContain('The full article will be added soon')
  },
)

test.each([
  ['members', members],
  ['projects', projects],
  ['posts', posts],
])('uses unique kebab-case slugs for %s', (_label, records) => {
  const slugs = records.map((record) => record.slug)

  expect(new Set(slugs).size).toBe(slugs.length)
  for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
})

test('provides Persian and English names and titles', () => {
  const labels = [
    ...members.map((member) => member.name),
    ...projects.map((project) => project.title),
    ...posts.map((post) => post.title),
    ...posts.map((post) => post.summary),
  ]

  for (const label of labels) {
    expect(label.fa.trim()).not.toBe('')
    expect(label.en.trim()).not.toBe('')
  }
})

test('provides at least one HTTPS link for every project', () => {
  for (const { slug, liveUrl, repositoryUrl } of projects) {
    const urls = [liveUrl, repositoryUrl].filter((url) => url !== undefined)

    expect(urls.length, slug).toBeGreaterThan(0)
    for (const url of urls) {
      expect(new URL(url).protocol, slug).toBe('https:')
    }
  }
})

test('provides Persian and English alt text for every picture', () => {
  const pictures = [
    ...members.map((member) => member.portrait),
    ...projects.map((project) => project.image),
    ...posts.map((post) => post.cover),
  ]

  for (const picture of pictures) {
    if (!picture) continue
    expect(picture.alt.fa.trim(), picture.src).not.toBe('')
    expect(picture.alt.en.trim(), picture.src).not.toBe('')
  }
})

test('provides a résumé PDF URL for every member', () => {
  for (const { slug, resumePdfUrl } of members) {
    expect(resumePdfUrl?.trim() ?? '', slug).not.toBe('')
  }
})

test('uses valid YYYY-MM-DD publication dates for every post', () => {
  for (const { slug, publishedAt } of posts) {
    expect(publishedAt, slug).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(new Date(publishedAt).toISOString().slice(0, 10), slug).toBe(
      publishedAt,
    )
  }
})
