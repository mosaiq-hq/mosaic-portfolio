import { expect, test } from 'vitest'
import { sampleMember } from '../data/fixtures'
import { filterMembers } from './memberFilters'

const firstAvailable = { ...sampleMember, slug: 'first', available: true }
const lastAvailable = { ...sampleMember, slug: 'last', available: true }
const members = [firstAvailable, sampleMember, lastAvailable]

test('returns all members when filtering is disabled', () => {
  expect(filterMembers(members, false)).toEqual(members)
})

test('returns available members in their original order without changing the source', () => {
  expect(filterMembers(members, true)).toEqual([firstAvailable, lastAvailable])
  expect(members).toEqual([firstAvailable, sampleMember, lastAvailable])
})

test('returns an empty list when nobody is available', () => {
  expect(filterMembers([sampleMember], true)).toEqual([])
})
