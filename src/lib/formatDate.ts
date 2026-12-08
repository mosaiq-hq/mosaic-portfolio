import type { Language } from '../data/types'
import { localeFromLanguage } from './localeFromLanguage'

export function formatDate(date: string, language: Language): string {
  return new Intl.DateTimeFormat(localeFromLanguage(language), {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(date))
}
