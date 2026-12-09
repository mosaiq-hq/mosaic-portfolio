import { expect, test, vi } from 'vitest'
import { buildCommandGroups } from './commandPalette'

const catalog = {
  navigation: [{ to: '/', label: { en: 'Home', fa: 'خانه' } }],
  projects: [{ slug: 'mosaic', title: { en: 'Mosaic', fa: 'موزاییک' } }],
  publishedPosts: [{ slug: 'design', title: { en: 'Design', fa: 'طراحی' } }],
  members: [{ slug: 'sara', name: { en: 'Sara', fa: 'سارا' } }],
} as const

test('builds localized groups in order and defers navigation until a command runs', () => {
  const navigateTo = vi.fn()
  const groups = buildCommandGroups({
    ...catalog,
    language: 'fa',
    theme: 'light',
    navigateTo,
    toggleTheme: vi.fn(),
    setLanguage: vi.fn(),
  })

  expect(
    groups.map(({ label, commands }) => [label, commands.map(({ id }) => id)]),
  ).toEqual([
    ['ناوبری', ['page-/']],
    ['پروژه‌ها', ['project-mosaic']],
    ['مقاله‌ها', ['article-design']],
    ['رزومه‌ها', ['resume-sara']],
    ['تنظیمات', ['theme', 'language']],
  ])
  expect(navigateTo).not.toHaveBeenCalled()

  for (const { commands } of groups.slice(0, 4)) commands[0].run()

  expect(navigateTo.mock.calls).toEqual([
    [{ to: '/' }],
    [{ to: '/projects/$slug', params: { slug: 'mosaic' } }],
    [{ to: '/blog/$slug', params: { slug: 'design' } }],
    [{ to: '/team/$slug', params: { slug: 'sara' } }],
  ])
})

test.each([
  {
    language: 'en',
    theme: 'light',
    nextLanguage: 'fa',
    themeLabel: 'Switch to dark theme',
    languageLabel: 'Switch language to Persian',
  },
  {
    language: 'fa',
    theme: 'dark',
    nextLanguage: 'en',
    themeLabel: 'تغییر به تم روشن',
    languageLabel: 'تغییر زبان به انگلیسی',
  },
] as const)(
  'builds preference commands for $language in the $theme theme',
  (testCase) => {
    const { language, theme, nextLanguage, themeLabel, languageLabel } =
      testCase
    const toggleTheme = vi.fn()
    const setLanguage = vi.fn()
    const groups = buildCommandGroups({
      ...catalog,
      language,
      theme,
      navigateTo: vi.fn(),
      toggleTheme,
      setLanguage,
    })
    const [themeCommand, languageCommand] = groups[4].commands

    expect(themeCommand.label[language]).toBe(themeLabel)
    expect(languageCommand.label[language]).toBe(languageLabel)
    expect(toggleTheme).not.toHaveBeenCalled()
    expect(setLanguage).not.toHaveBeenCalled()

    themeCommand.run()
    languageCommand.run()

    expect(toggleTheme).toHaveBeenCalledExactlyOnceWith()
    expect(setLanguage).toHaveBeenCalledExactlyOnceWith(nextLanguage)
  },
)
