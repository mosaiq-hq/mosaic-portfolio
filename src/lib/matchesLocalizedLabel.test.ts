import { expect, test } from 'vitest'
import { matchesLocalizedLabel } from './matchesLocalizedLabel'

const label = { en: 'Shard Market', fa: 'شارد مارکت' }

test.each([
  ['  SHARD  ', true],
  ['مارکت', true],
  ['   ', true],
  ['FilmCheck', false],
  ['رزومه', false],
] as const)('matches a bilingual label against %j', (query, expected) => {
  expect(matchesLocalizedLabel(label, query)).toBe(expected)
})

test.each(['فیلم‌چک', 'فیلم چک', 'فيلم چك', 'فیلمچک'])(
  'matches FilmCheck with Persian spelling and spacing variants (%s)',
  (query) => {
    expect(
      matchesLocalizedLabel({ en: 'FilmCheck', fa: 'فیلم‌چک' }, query),
    ).toBe(true)
  },
)

test('normalizes Arabic letters and spaces in labels too', () => {
  expect(
    matchesLocalizedLabel({ en: 'FilmCheck', fa: 'فيلم چك' }, 'فیلم‌چک'),
  ).toBe(true)
})
