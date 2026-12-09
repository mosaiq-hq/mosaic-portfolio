import type { ArticleImage } from '../data/types'
import { parseArticleBody } from './parseArticleBody'

export function readingMinutes(
  body: string,
  images?: Readonly<Record<string, ArticleImage>>,
): number {
  const text = parseArticleBody(body)
    .map((block) => {
      switch (block.kind) {
        case 'heading':
          return block.text
        case 'quote':
          return block.lines.join(' ')
        case 'figure':
          return images?.[block.key] ? block.caption : undefined
        case 'paragraph':
          return block.parts.map((part) => part.text).join('')
      }
    })
    .join(' ')
  const words = text.match(/\S+/g)?.length ?? 0
  return Math.max(1, Math.ceil(words / 200))
}
