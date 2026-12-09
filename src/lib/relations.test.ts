import { expect, test } from 'vitest'
import type { Post } from '../data/types'
import { sortPosts } from './relations'

test('sorts featured posts first and then newest first without changing the input', () => {
  const text = { fa: 'نوشته', en: 'Article' }
  const article = {
    status: 'published',
    color: 'midnight',
    title: text,
    summary: text,
    body: text,
    authorSlug: 'author',
    tags: [],
  } satisfies Omit<Post, 'slug' | 'publishedAt'>

  const list = [
    { ...article, slug: 'older', publishedAt: '2026-01-02' },
    { ...article, slug: 'newer', publishedAt: '2026-01-03' },
    { ...article, slug: 'featured', publishedAt: '2026-01-01', featured: true },
  ]

  expect(sortPosts(list).map((post) => post.slug)).toEqual([
    'featured',
    'newer',
    'older',
  ])
  expect(list.map((post) => post.slug)).toEqual(['older', 'newer', 'featured'])
})
