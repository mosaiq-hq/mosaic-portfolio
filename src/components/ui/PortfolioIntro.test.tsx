import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, expect, test, vi } from 'vitest'
import { LanguageContext } from '../../context/language'
import { ThemeContext } from '../../context/theme'
import { PortfolioIntro } from './PortfolioIntro'

afterEach(() => vi.unstubAllGlobals())

test.each([
  { reduced: false, play: true },
  { reduced: true, play: false },
])(
  'plays only without reduced motion (reduced=$reduced)',
  ({ reduced, play }) => {
    vi.stubGlobal('window', {
      matchMedia: () => ({ matches: reduced }),
    })
    const markup = renderToStaticMarkup(
      <ThemeContext.Provider value={{ theme: 'light', toggleTheme() {} }}>
        <LanguageContext.Provider value={{ language: 'en', setLanguage() {} }}>
          <PortfolioIntro />
        </LanguageContext.Provider>
      </ThemeContext.Provider>,
    )
    expect(markup.includes('<dialog')).toBe(play)
    if (play) expect(markup).toContain('data-ready="false"')
    if (!play) expect(markup).toBe('')
  },
)
