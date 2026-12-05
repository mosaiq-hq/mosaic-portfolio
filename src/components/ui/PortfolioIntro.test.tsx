import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, expect, test, vi } from 'vitest'
import { LanguageContext } from '../../context/language'
import { ThemeContext } from '../../context/theme'
import { PortfolioIntro } from './PortfolioIntro'

afterEach(() => vi.unstubAllGlobals())

test.each([
  { seen: null, reduced: false, play: true },
  { seen: '1', reduced: false, play: false },
  { seen: null, reduced: true, play: false },
])(
  'intro eligibility with seen=$seen and reduced motion=$reduced',
  ({ seen, reduced, play }) => {
    vi.stubGlobal('window', {
      sessionStorage: { getItem: () => seen },
      matchMedia: () => ({ matches: reduced }),
    })
    const markup = renderToStaticMarkup(
      <ThemeContext.Provider value={{ theme: 'light', toggleTheme() {} }}>
        <LanguageContext.Provider value={{ language: 'en', setLanguage() {} }}>
          <PortfolioIntro
            portraits={[{ current: null }, { current: null }]}
            onStageChange={() => {}}
          />
        </LanguageContext.Provider>
      </ThemeContext.Provider>,
    )
    expect(markup.includes('<dialog')).toBe(play)
    expect(markup).not.toContain('<img')
    if (!play) expect(markup).toBe('')
  },
)
