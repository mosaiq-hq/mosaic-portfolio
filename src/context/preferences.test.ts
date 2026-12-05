import { afterEach, expect, test, vi } from 'vitest'
import { readPreference, savePreference } from './preferences'

afterEach(() => vi.unstubAllGlobals())

test('stores theme and language independently and returns null for missing preferences', () => {
  const values = new Map<string, string>()
  vi.stubGlobal('window', {
    localStorage: {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    },
  })

  expect(readPreference('mosaic-theme')).toBeNull()
  savePreference('mosaic-theme', 'dark')
  savePreference('mosaic-language', 'fa')

  expect(readPreference('mosaic-theme')).toBe('dark')
  expect(readPreference('mosaic-language')).toBe('fa')
})

test('falls back safely when the browser blocks storage access', () => {
  vi.stubGlobal('window', {
    get localStorage() {
      throw new DOMException('Storage access denied', 'SecurityError')
    },
  })

  expect(readPreference('mosaic-theme')).toBeNull()
  expect(() => savePreference('mosaic-theme', 'dark')).not.toThrow()
})
