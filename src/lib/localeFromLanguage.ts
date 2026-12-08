import type { Language } from '../data/types'

export function localeFromLanguage(language: Language): string {
  return language === 'fa' ? 'fa-IR' : 'en-US'
}
