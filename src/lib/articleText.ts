import type { Localized } from '../data/types'

const articles = import.meta.glob<string>('../data/articles/*.md', {
  query: '?raw',
  import: 'default',
})

export async function loadArticleText(slug: string): Promise<Localized> {
  const en = articles[`../data/articles/${slug}.en.md`]
  const fa = articles[`../data/articles/${slug}.fa.md`]
  if (!en || !fa) throw new Error(`Missing article text for ${slug}`)

  const [english, persian] = await Promise.all([en(), fa()])
  return { en: english, fa: persian }
}
