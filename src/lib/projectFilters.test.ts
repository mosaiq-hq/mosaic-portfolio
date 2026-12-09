import { expect, test } from 'vitest'
import { projects as publicProjects } from '../data/projects'
import type { Project, ProjectFilters } from '../data/types'
import { filterProjects } from './projectFilters'

const text = { fa: 'پروژه', en: 'Project' }
const details = {
  color: 'neutral',
  summary: text,
  problem: text,
  solution: text,
  lessons: text,
  achievements: [],
  tools: [],
} satisfies Omit<Project, 'slug' | 'title' | 'memberSlugs' | 'tags'>

const projects: Project[] = [
  {
    ...details,
    slug: 'book-shop',
    title: { fa: 'کتاب‌فروشی', en: 'Book Shop' },
    memberSlugs: ['sara'],
    tags: ['react'],
  },
  {
    ...details,
    slug: 'plant-shop',
    title: { fa: 'فروشگاه گل', en: 'Plant Shop' },
    memberSlugs: ['ali'],
    tags: ['react'],
  },
  {
    ...details,
    slug: 'portfolio',
    title: { fa: 'نمونه‌کار', en: 'Portfolio' },
    memberSlugs: ['sara'],
    tags: ['typescript'],
  },
]

function filteredSlugs(filters: ProjectFilters) {
  return filterProjects(projects, filters).map((project) => project.slug)
}

test('searches both titles and tags with case-insensitive, trimmed queries', () => {
  expect(filteredSlugs({ q: '  SHOP ' })).toEqual(['book-shop', 'plant-shop'])
  expect(filteredSlugs({ q: 'کتاب' })).toEqual(['book-shop'])
  expect(filteredSlugs({ q: 'TYPESCRIPT' })).toEqual(['portfolio'])
})

test.each(['فیلم چک', 'فیلم‌چک', 'فيلم چك'])('finds FilmCheck for %s', (q) => {
  expect(
    filterProjects(publicProjects, { q }).map((project) => project.slug),
  ).toEqual(['filmcheck'])
})

test('requires the query, member and tag filters to all match', () => {
  const filters = { q: 'shop', member: 'sara', tag: 'react' }

  expect(filteredSlugs({ member: 'sara' })).toEqual(['book-shop', 'portfolio'])
  expect(filteredSlugs({ tag: 'react' })).toEqual(['book-shop', 'plant-shop'])
  expect(filteredSlugs(filters)).toEqual(['book-shop'])
  expect(filteredSlugs({ ...filters, q: 'portfolio' })).toEqual([])
  expect(filteredSlugs({ ...filters, tag: 'typescript' })).toEqual([])
})

test('preserves listing order for blank input and returns no matches for an unknown title', () => {
  expect(filteredSlugs({ q: ' ' })).toEqual([
    'book-shop',
    'plant-shop',
    'portfolio',
  ])
  expect(filteredSlugs({ q: 'calendar' })).toEqual([])
})
