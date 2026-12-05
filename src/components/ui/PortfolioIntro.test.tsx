import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, expect, test, vi } from 'vitest'
import { LanguageContext } from '../../context/language'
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
      <LanguageContext.Provider value={{ language: 'en', setLanguage() {} }}>
        <PortfolioIntro homeHeading={{ current: null }} homeSections={{ current: null }} teamGrid={{ current: null }} />
      </LanguageContext.Provider>,
    )
    expect(markup.includes('<dialog')).toBe(play)
    expect(markup).not.toContain('<img')
    if (!play) {
      expect(markup).toBe('')
      return
    }

    expect(markup).toMatch(/<video[^>]*muted=""[^>]*playsInline=""/i)
    expect(markup).toMatch(/type="video\/webm".*type="video\/mp4"/)
    expect(markup).not.toMatch(/\s(?:controls|loop)=/)
    expect(markup).toContain('Skip intro')
  },
)

test('omits the intro and its sources when session storage cannot be read', () => {
  vi.stubGlobal('window', {
    sessionStorage: {
      getItem() {
        throw new Error('Storage unavailable')
      },
    },
  })

  const markup = renderToStaticMarkup(
    <LanguageContext.Provider value={{ language: 'en', setLanguage() {} }}>
      <PortfolioIntro homeHeading={{ current: null }} homeSections={{ current: null }} teamGrid={{ current: null }} />
    </LanguageContext.Provider>,
  )

  expect(markup).toBe('')
})
