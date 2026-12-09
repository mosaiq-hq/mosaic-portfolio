import { expect, test } from 'vitest'
import { parseArticleBody } from './parseArticleBody'

test('parses headings and multiline quotes in article order', () => {
  expect(parseArticleBody('## Heading\n\n> First line\n> Second line')).toEqual(
    [
      { kind: 'heading', text: 'Heading' },
      { kind: 'quote', lines: ['First line', 'Second line'] },
    ],
  )
})

test('splits bold spans from surrounding paragraph text', () => {
  expect(parseArticleBody('Before **bold** after')).toEqual([
    {
      kind: 'paragraph',
      parts: [
        { text: 'Before ', bold: false },
        { text: 'bold', bold: true },
        { text: ' after', bold: false },
      ],
    },
  ])
})

test('ignores whitespace-only article bodies', () => {
  expect(parseArticleBody('  \n\t\n  ')).toEqual([])
})
