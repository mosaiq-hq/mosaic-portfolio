import { expect, test } from 'vitest'
import { sampleMember, samplePost } from './fixtures'
import { members } from './members'
import { posts } from './posts'
import { projects } from './projects'

test('project contributors and post authors resolve to members', () => {
  expect(members.length).toBeGreaterThan(0)
  expect(projects.length).toBeGreaterThan(0)

  const memberSlugs = new Set(members.map((member) => member.slug))
  const contributorSlugs = projects.flatMap((project) => project.memberSlugs)
  const authorSlugs = posts.filter((post) => post.status === 'published').map((post) => post.authorSlug)

  for (const slug of [...contributorSlugs, ...authorSlugs]) {
    expect(memberSlugs.has(slug)).toBe(true)
  }
})

test('keeps the sample author and article out of public data', () => {
  expect(posts.some((post) => post.slug === samplePost.slug)).toBe(false)
  expect(members.some((member) => member.slug === sampleMember.slug)).toBe(false)
})

test('provides at least four published articles with every member represented and at most one featured', () => {
  const published = posts.filter((post) => post.status === 'published')
  const authors = new Set(published.map((post) => post.authorSlug))

  expect(published.length).toBeGreaterThanOrEqual(4)
  expect(authors).toEqual(new Set(members.map((member) => member.slug)))
  expect(published.filter((post) => post.featured).length).toBeLessThanOrEqual(1)
})

test.each(posts.filter((post) => post.status === 'published'))(
  'provides both Markdown bodies without a level-one heading for $slug',
  ({ body }) => {
    for (const text of [body.fa, body.en]) {
      expect(text.trim()).not.toBe('')
      expect(text).not.toMatch(/^# /m)
    }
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
