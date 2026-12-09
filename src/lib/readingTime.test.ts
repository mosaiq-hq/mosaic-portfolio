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

test('counts rendered headings, quotes, and paragraphs without markup', () => {
  const paragraph = Array(197).fill('word').join(' ')
  const body = `## Heading\n\n> First\n> Second\n\n${paragraph}**.**`

  expect(readingMinutes(body)).toBe(1)
  expect(readingMinutes(`${body} another`)).toBe(2)
})

test('counts a figure caption only when its image is displayed', () => {
  const paragraph = Array(199).fill('واژه').join(' ')
  const body = `${paragraph}\n\n![توضیح جایگزین تصویر](diagram "نمودار")\n\n![تصویر دوم](missing "عنوان تصویر دوم")`
  const images = { diagram: { src: '/diagram.webp', width: 640, height: 280 } }

  expect(readingMinutes(body, images)).toBe(1)
  expect(readingMinutes(`${body}\n\nپایان`, images)).toBe(2)
  expect(readingMinutes(`${body}\n\nپایان`)).toBe(1)
})
