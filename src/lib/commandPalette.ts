import type { Language, Localized, Member, Post, Project } from '../data/types'

export const commandPaletteCopy = {
  en: {
    title: 'Command palette',
    search: 'Search commands',
    placeholder: 'Search or type a command...',
    navigate: 'Navigate',
    select: 'Select',
    dismiss: 'Close',
    close: 'Close command palette',
    navigation: 'Navigation',
    projects: 'Projects',
    articles: 'Articles',
    resumes: 'Résumés',
    actions: 'Actions',
    empty: 'No matching commands',
  },
  fa: {
    title: 'پالت فرمان',
    search: 'جست‌وجوی فرمان‌ها',
    placeholder: 'جست‌وجو یا وارد کردن فرمان...',
    navigate: 'جابه‌جایی',
    select: 'انتخاب',
    dismiss: 'بستن',
    close: 'بستن پالت فرمان',
    navigation: 'ناوبری',
    projects: 'پروژه‌ها',
    articles: 'مقاله‌ها',
    resumes: 'رزومه‌ها',
    actions: 'تنظیمات',
    empty: 'فرمانی پیدا نشد',
  },
}

export const themeLabels = {
  light: { en: 'Switch to light theme', fa: 'تغییر به تم روشن' },
  dark: { en: 'Switch to dark theme', fa: 'تغییر به تم تیره' },
}
const languageLabels = {
  en: { en: 'Switch language to English', fa: 'تغییر زبان به انگلیسی' },
  fa: { en: 'Switch language to Persian', fa: 'تغییر زبان به فارسی' },
}

export const searchIcon =
  'M16 10.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0ZM15 15l5 5'
export const closeIcon = 'm6 6 12 12M18 6 6 18'
const navigationIcons = {
  '/': 'M3 10.5 12 3l9 7.5M5 9v11h5v-6h4v6h5V9',
  '/team':
    'M15 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m18 0v-2a4 4 0 0 0-3-3.9M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-3a4 4 0 0 1 0 7.5',
  '/projects': 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
  '/blog':
    'M12 5v15m0-15C9 3 6 3 3 4v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Z',
}
const themeIcons = {
  dark: 'M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z',
  light:
    'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5',
}

const projectIcon = 'M3 7V5h6l2 2h10v12H3Z'
const articleIcon = 'M6 3h8l4 4v14H6Zm8 0v5h4M9 12h6m-6 4h6'
const resumeIcon =
  'M5 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2m-3-13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z'
const languageIcon =
  'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18m-9-9c4 5 4 13 0 18-4-5-4-13 0-18Z'

export type Command = {
  id: string
  label: Localized
  icon: string
  run: () => void
}

type PagePath = keyof typeof navigationIcons
type CommandDestination =
  | { to: PagePath }
  | {
      to: '/projects/$slug' | '/blog/$slug' | '/team/$slug'
      params: { slug: string }
    }

export function buildCommandGroups({
  language,
  theme,
  navigation,
  projects,
  publishedPosts,
  members,
  navigateTo,
  toggleTheme,
  setLanguage,
}: {
  language: Language
  theme: keyof typeof themeLabels
  navigation: readonly { to: PagePath; label: Localized }[]
  projects: readonly Pick<Project, 'slug' | 'title'>[]
  publishedPosts: readonly Pick<Post, 'slug' | 'title'>[]
  members: readonly Pick<Member, 'slug' | 'name'>[]
  navigateTo: (destination: CommandDestination) => void
  toggleTheme: () => void
  setLanguage: (language: Language) => void
}): { label: string; commands: Command[] }[] {
  const text = commandPaletteCopy[language]
  const nextTheme = theme === 'light' ? 'dark' : 'light'
  const nextLanguage = language === 'en' ? 'fa' : 'en'

  return [
    {
      label: text.navigation,
      commands: navigation.map(({ to, label }) => ({
        id: `page-${to}`,
        label,
        icon: navigationIcons[to],
        run: () => navigateTo({ to }),
      })),
    },
    {
      label: text.projects,
      commands: projects.map(({ slug, title }) => ({
        id: `project-${slug}`,
        label: title,
        icon: projectIcon,
        run: () => navigateTo({ to: '/projects/$slug', params: { slug } }),
      })),
    },
    {
      label: text.articles,
      commands: publishedPosts.map(({ slug, title }) => ({
        id: `article-${slug}`,
        label: title,
        icon: articleIcon,
        run: () => navigateTo({ to: '/blog/$slug', params: { slug } }),
      })),
    },
    {
      label: text.resumes,
      commands: members.map(({ slug, name }) => ({
        id: `resume-${slug}`,
        label: name,
        icon: resumeIcon,
        run: () => navigateTo({ to: '/team/$slug', params: { slug } }),
      })),
    },
    {
      label: text.actions,
      commands: [
        {
          id: 'theme',
          label: themeLabels[nextTheme],
          icon: themeIcons[nextTheme],
          run: toggleTheme,
        },
        {
          id: 'language',
          label: languageLabels[nextLanguage],
          icon: languageIcon,
          run: () => setLanguage(nextLanguage),
        },
      ],
    },
  ]
}
