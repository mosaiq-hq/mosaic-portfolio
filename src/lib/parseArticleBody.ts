type ArticleBlock =
  | { kind: 'heading'; text: string }
  | { kind: 'quote'; lines: string[] }
  | { kind: 'paragraph'; parts: { text: string; bold: boolean }[] }

export function parseArticleBody(body: string): ArticleBlock[] {
  return body
    .split(/\n\s*\n/)
    .filter((block) => block.trim())
    .map((block) => {
      if (block.startsWith('## ')) {
        return { kind: 'heading', text: block.slice(3) }
      }

      if (block.startsWith('> ')) {
        return { kind: 'quote', lines: block.slice(2).split(/\n> /) }
      }

      const parts = block.split(/\*\*([^*\n]+)\*\*/).map((text, index) => ({
        text,
        bold: index % 2 === 1,
      }))

      return { kind: 'paragraph', parts }
    })
}
