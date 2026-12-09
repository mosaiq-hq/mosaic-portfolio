import type { Localized } from '../data/types'

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replaceAll('ي', 'ی')
    .replaceAll('ك', 'ک')
    .replace(/[\s\u200c]+/g, '')
}

export function matchesLocalizedLabel(
  { en, fa }: Localized,
  query: string,
): boolean {
  const normalized = normalize(query)
  return (
    normalize(en).includes(normalized) || normalize(fa).includes(normalized)
  )
}
