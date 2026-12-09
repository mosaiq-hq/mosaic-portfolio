import { useNavigate } from '@tanstack/react-router'
import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { useLanguage } from '../../context/language'
import { useTheme } from '../../context/theme'
import { members } from '../../data/members'
import { projects } from '../../data/projects'
import {
  buildCommandGroups,
  closeIcon,
  commandPaletteCopy,
  searchIcon,
} from '../../lib/commandPalette'
import type { Command } from '../../lib/commandPalette'
import { matchesLocalizedLabel } from '../../lib/matchesLocalizedLabel'
import { publishedPosts } from '../../lib/relations'
import styles from './CommandPalette.module.css'
import { navigation } from './navigation'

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
  const text = commandPaletteCopy[language]
  const groups = buildCommandGroups({
    language,
    theme,
    navigation,
    projects,
    publishedPosts,
    members,
    navigateTo: (destination) => void navigate(destination).then(onNavigate),
    toggleTheme,
    setLanguage,
  })
  const visibleGroups = groups
    .map(({ label, commands }) => ({
      label,
      commands: commands.filter((command) =>
        matchesLocalizedLabel(command.label, query),
      ),
    }))
    .filter(({ commands }) => commands.length > 0)
  const results = visibleGroups.flatMap(({ commands }) => commands)
  const selected =
    results.find((command) => command.id === selectedId) ?? results[0]

  useEffect(() => {
    function onShortcut(event: globalThis.KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.shiftKey ||
        event.altKey ||
        !(event.ctrlKey || event.metaKey) ||
        (event.key.toLowerCase() !== 'k' && event.code !== 'KeyK')
      )
        return

      const palette = dialog.current
      if (!palette || (!palette.open && document.querySelector('dialog:modal')))
        return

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
      const next =
        results[
          (results.indexOf(selected) + step + results.length) % results.length
        ]
      setResultsState((state) => ({ ...state, selectedId: next.id }))
      document
        .getElementById(optionId(next))
        ?.scrollIntoView({ block: 'nearest' })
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
        <kbd className={styles.triggerHint} aria-hidden="true" dir="ltr">
          Ctrl/⌘ K
        </kbd>
      </button>

      <dialog
        id={id}
        ref={dialog}
        className={styles.dialog}
        aria-label={text.title}
        onClose={() => {
          // A hidden dialog can retain the scroll position of its results.
          setResultsState((state) => ({
            query: '',
            listKey: state.listKey + 1,
          }))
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
              <svg
                className={styles.icon}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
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
                aria-activedescendant={
                  selected ? optionId(selected) : undefined
                }
                placeholder={text.placeholder}
                autoComplete="off"
                value={query}
                onChange={(event) => {
                  const query = event.target.value
                  setResultsState((state) => ({
                    ...state,
                    query,
                    selectedId: undefined,
                  }))
                  list.current?.scrollTo({ top: 0 })
                }}
                onKeyDown={onSearchKeyDown}
              />
            </label>
            <button
              type="button"
              className={buttonClassName}
              aria-label={text.close}
              onClick={() => dialog.current?.close()}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={closeIcon} />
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
              if (dialog.current?.open)
                search.current?.focus({ preventScroll: true })
            }}
          >
            {visibleGroups.map(({ label, commands }) => (
              <div key={label} role="group" aria-label={label}>
                <p className={styles.groupLabel} aria-hidden="true">
                  {label}
                </p>
                {commands.map((command) => (
                  <div
                    key={command.id}
                    id={optionId(command)}
                    role="option"
                    aria-selected={command === selected}
                    onClick={() => execute(command)}
                  >
                    <svg
                      className={styles.icon}
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d={command.icon} />
                    </svg>
                    <bdi>{command.label[language]}</bdi>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p role="status" className={styles.status}>
            {results.length ? '' : text.empty}
          </p>
          <div className={styles.hints}>
            <span>
              <kbd dir="ltr">↑ ↓</kbd>
              {text.navigate}
            </span>
            <span>
              <kbd>↵</kbd>
              {text.select}
            </span>
            <span>
              <kbd dir="ltr">Esc</kbd>
              {text.dismiss}
            </span>
          </div>
        </div>
      </dialog>
    </>
  )
}
