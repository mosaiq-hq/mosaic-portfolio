import { expect, test } from 'vitest'
import { readingMinutes } from './readingTime'

test.each([
  ['', 1],
  [' \t\n ', 1],
  ['یک مقالهٔ کوتاه', 1],
  [Array(200).fill('word').join(' \n\t '), 1],
  [Array(201).fill('word').join(' '), 2],
])(
  'estimates reading time at 200 words per minute (case %#)',
  (text, minutes) => {
    expect(readingMinutes(text)).toBe(minutes)
  },
)
