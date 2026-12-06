import { useNavigate } from '@tanstack/react-router'
import type { NavigateOptions, RegisteredRouter } from '@tanstack/react-router'
import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { useLanguage } from '../../context/language'
import { useTheme } from '../../context/theme'
import { members } from '../../data/members'
import { projects } from '../../data/projects'
import type { Localized } from '../../data/types'
import { matchesLocalizedLabel } from '../../lib/matchesLocalizedLabel'
import { publishedPosts } from '../../lib/relations'
import styles from './CommandPalette.module.css'
import { navigation } from './navigation'

const copy = {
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

const themeLabels = {
  light: { en: 'Switch to light theme', fa: 'تغییر به تم روشن' },
  dark: { en: 'Switch to dark theme', fa: 'تغییر به تم تیره' },
}
const languageLabels = {
  en: { en: 'Switch language to English', fa: 'تغییر زبان به انگلیسی' },
  fa: { en: 'Switch language to Persian', fa: 'تغییر زبان به فارسی' },
}

const searchIcon = 'M16 10.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0ZM15 15l5 5'
const navigationIcons = {
  '/': 'M3 10.5 12 3l9 7.5M5 9v11h5v-6h4v6h5V9',
  '/team': 'M15 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m18 0v-2a4 4 0 0 0-3-3.9M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-3a4 4 0 0 1 0 7.5',
  '/projects': 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
  '/blog': 'M12 5v15m0-15C9 3 6 3 3 4v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Z',
}
const themeIcons = {
  dark: 'M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z',
  light: 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5',
}

type Command = {
  id: string
  label: Localized
  icon: string
  run: () => void
}

export function CommandPalette({
  buttonClassName,
  onNavigate,
}: {
  buttonClassName: string
  onNavigate: () => void
}) {
  const navigate = useNavigate()
  const { language, setLanguage } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const [{ query, selectedId, listKey }, setResultsState] = useState<{
    query: string
    selectedId?: string
    listKey: number
  }>({ query: '', listKey: 0 })
  const dialog = useRef<HTMLDialogElement>(null)
  const search = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const id = useId()
  const listId = `${id}-results`
  const text = copy[language]
  const nextTheme = theme === 'light' ? 'dark' : 'light'
  const nextLanguage = language === 'en' ? 'fa' : 'en'
  function navigateTo<TTo extends string>(options: NavigateOptions<RegisteredRouter, string, TTo>) {
    void navigate(options).then(onNavigate)
  }

  const groups: { label: string; commands: Command[] }[] = [
    {
      label: text.navigation,
      commands: navigation.map(({ to, label }) => ({
        id: `page-${to}`, label, icon: navigationIcons[to],
        run: () => navigateTo({ to }),
      })),
    },
    {
      label: text.projects,
      commands: projects.map(({ slug, title }) => ({
        id: `project-${slug}`, label: title,
        icon: 'M3 7V5h6l2 2h10v12H3Z',
        run: () => navigateTo({ to: '/projects/$slug', params: { slug } }),
      })),
    },
    {
      label: text.articles,
      commands: publishedPosts.map(({ slug, title }) => ({
        id: `article-${slug}`, label: title,
        icon: 'M6 3h8l4 4v14H6Zm8 0v5h4M9 12h6m-6 4h6',
        run: () => navigateTo({ to: '/blog/$slug', params: { slug } }),
      })),
    },
    {
      label: text.resumes,
      commands: members.map(({ slug, name }) => ({
        id: `resume-${slug}`, label: name,
        icon: 'M5 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2m-3-13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
        run: () => navigateTo({ to: '/team/$slug', params: { slug } }),
      })),
    },
    {
      label: text.actions,
      commands: [
        { id: 'theme', label: themeLabels[nextTheme], icon: themeIcons[nextTheme], run: toggleTheme },
        {
          id: 'language', label: languageLabels[nextLanguage],
          icon: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18m-9-9c4 5 4 13 0 18-4-5-4-13 0-18Z',
          run: () => setLanguage(nextLanguage),
        },
      ],
    },
  ]
  const visibleGroups = groups.map(({ label, commands }) => ({
    label, commands: commands.filter((command) => matchesLocalizedLabel(command.label, query)),
  })).filter(({ commands }) => commands.length > 0)
  const results = visibleGroups.flatMap(({ commands }) => commands)
  const selected = results.find((command) => command.id === selectedId) ?? results[0]

  useEffect(() => {
    function onShortcut(event: globalThis.KeyboardEvent) {
      if (
        event.defaultPrevented || event.isComposing || event.shiftKey || event.altKey ||
        !(event.ctrlKey || event.metaKey) ||
        (event.key.toLowerCase() !== 'k' && event.code !== 'KeyK')
      ) return

      const palette = dialog.current
      if (!palette || (!palette.open && document.querySelector('dialog:modal'))) return

      event.preventDefault()
      if (!palette.open) palette.showModal()
    }

    window.addEventListener('keydown', onShortcut)
    return () => window.removeEventListener('keydown', onShortcut)
  }, [])

  function optionId(command: Command) {
    return `${id}-${command.id}`
  }

  function execute(command: Command) {
    dialog.current?.close()
    command.run()
  }

  function onSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || !selected) return
    if (event.key === 'Enter') {
      event.preventDefault()
      execute(selected)
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      const next = results[(results.indexOf(selected) + step + results.length) % results.length]
      setResultsState((state) => ({ ...state, selectedId: next.id }))
      document.getElementById(optionId(next))?.scrollIntoView({ block: 'nearest' })
    }
  }

  return (
    <>
      <button
        type="button"
        className={`${buttonClassName} ${styles.trigger}`}
        aria-label={text.title}
        aria-haspopup="dialog"
        aria-controls={id}
        aria-keyshortcuts="Control+K Meta+K"
        onClick={(event) => {
          event.currentTarget.focus()
          dialog.current?.showModal()
        }}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={searchIcon} />
        </svg>
        <kbd className={styles.triggerHint} aria-hidden="true" dir="ltr">Ctrl/⌘ K</kbd>
      </button>

      <dialog
        id={id}
        ref={dialog}
        className={styles.dialog}
        aria-label={text.title}
        onClose={() => {
          // A hidden dialog can retain the scroll position of its results.
          setResultsState((state) => ({ query: '', listKey: state.listKey + 1 }))
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') event.stopPropagation()
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        <div className={styles.panel}>
          <div className={styles.searchRow}>
            <label className={styles.searchField}>
              <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
                <path d={searchIcon} />
              </svg>
              <input
                ref={search}
                type="text"
                role="combobox"
                aria-label={text.search}
                aria-autocomplete="list"
                aria-expanded={results.length > 0}
                aria-controls={listId}
                aria-activedescendant={selected ? optionId(selected) : undefined}
                placeholder={text.placeholder}
                autoComplete="off"
                value={query}
                onChange={(event) => {
                  const query = event.target.value
                  setResultsState((state) => ({ ...state, query, selectedId: undefined }))
                  list.current?.scrollTo({ top: 0 })
                }}
                onKeyDown={onSearchKeyDown}
              />
            </label>
            <button type="button" className={buttonClassName} aria-label={text.close} onClick={() => dialog.current?.close()}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <div
            key={listKey}
            ref={list}
            id={listId}
            className={styles.results}
            role="listbox"
            aria-label={text.search}
            tabIndex={-1}
            hidden={!results.length}
            onClick={() => {
              if (dialog.current?.open) search.current?.focus({ preventScroll: true })
            }}
          >
            {visibleGroups.map(({ label, commands }) => (
              <div key={label} role="group" aria-label={label}>
                <p className={styles.groupLabel} aria-hidden="true">{label}</p>
                {commands.map((command) => (
                  <div
                    key={command.id}
                    id={optionId(command)}
                    role="option"
                    aria-selected={command === selected}
                    onClick={() => execute(command)}
                  >
                    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
                      <path d={command.icon} />
                    </svg>
                    <bdi>{command.label[language]}</bdi>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p role="status" className={styles.status}>{results.length ? '' : text.empty}</p>
          <div className={styles.hints}>
            <span><kbd dir="ltr">↑ ↓</kbd>{text.navigate}</span>
            <span><kbd>↵</kbd>{text.select}</span>
            <span><kbd dir="ltr">Esc</kbd>{text.dismiss}</span>
          </div>
        </div>
      </dialog>
    </>
  )
}
