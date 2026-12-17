const { chromium } = require('playwright')
const fs = require('node:fs')
process.chdir(__dirname)
const base = process.env.MOSAIC_SITE || 'https://www.mosaiq.ir'
const out = 'screenshots/'
fs.mkdirSync(out, { recursive: true })
const launch = {
  executablePath: process.env.CHROME || undefined,
  args: ['--hide-scrollbars', '--disable-gpu'],
}
if (process.env.HTTPS_PROXY) launch.proxy = { server: process.env.HTTPS_PROXY }
async function capture(
  browser,
  name,
  pathname,
  theme,
  language,
  width,
  height,
  mode,
) {
  const intro = mode === 'intro'
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: 1.5,
    reducedMotion: intro ? 'no-preference' : 'reduce',
  })
  page.on('requestfailed', (r) => {
    if (!r.failure()?.errorText.includes('ABORTED'))
      console.log('failed', r.url(), r.failure())
  })
  try {
    await page.addInitScript(
      ({ theme, language, intro }) => {
        localStorage.setItem('mosaic-theme', theme)
        localStorage.setItem('mosaic-language', language)
        // Keep the site's 4.5 s fallback from dismissing the intro during a slow video download.
        if (intro) {
          const later = window.setTimeout.bind(window)
          window.setTimeout = (fn, ms, ...a) =>
            later(fn, ms === 4500 ? 60000 : ms, ...a)
        }
        if (intro)
          document.addEventListener(
            'playing',
            (event) => {
              if (event.target.nodeName === 'VIDEO') {
                event.target.pause()
                event.target.currentTime = 1.25
              }
            },
            true,
          )
      },
      { theme, language, intro },
    )
    await page.goto(base + pathname, {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    })
    await page.locator('header').first().waitFor()
    if (intro) {
      await page.waitForFunction(
        () => {
          const v = document.querySelector('video')
          return (
            v?.paused && v.currentTime > 1 && v.readyState >= 2 && !v.seeking
          )
        },
        {},
        { timeout: 40000 },
      )
      await page.waitForFunction(
        () => document.querySelector('dialog[open] video') !== null,
      )
      await page.evaluate(async () => {
        const room = document.querySelector(
          'dialog[open] [style*="background-image"]',
        )
        if (room) {
          const image = new Image()
          image.src = getComputedStyle(room).backgroundImage.split('"')[1]
          await image.decode()
        }
      })
      await page.screenshot({ path: out + name + '.png' })
      await page.locator('dialog[open] video').waitFor({ timeout: 500 })
    } else {
      await page.locator('main h1').first().waitFor({ timeout: 15000 })
      if (mode === 'palette') {
        await page.keyboard.press('Control+k')
        await page.locator('dialog[open]').waitFor()
      }
      await page.evaluate(async () => {
        await document.fonts.ready
        await Promise.all(
          [...document.images]
            .filter(
              (el) =>
                el.getBoundingClientRect().top < innerHeight &&
                el.getBoundingClientRect().width > 0,
            )
            .map((img) => img.decode()),
        )
      })
      await page.waitForTimeout(500)
      if (name === 'blog') {
        await page
          .locator('main #published-articles + ul')
          .screenshot({ path: out + name + '.png' })
        return
      }
      console.log(
        name,
        await page.evaluate(() => [
          document.documentElement.dir,
          document.documentElement.dataset.theme,
          document.querySelector('main h1')?.innerText,
        ]),
      )
      if (mode === 'hero') {
        const edge = await page
          .locator('main h2')
          .first()
          .evaluate((h) => h.getBoundingClientRect().top)
        const limit = await page.evaluate(() =>
          Math.max(
            ...Array.from(document.querySelectorAll('main img'))
              .filter(
                (x) =>
                  x.getBoundingClientRect().width >= innerWidth * 0.85 &&
                  x.getBoundingClientRect().top < innerHeight,
              )
              .map((x) => x.getBoundingClientRect().bottom),
          ),
        )
        await page.screenshot({
          path: out + name + '.png',
          clip: {
            x: 0,
            y: 0,
            width,
            height: Math.round(limit > 0 ? limit : edge - 20),
          },
        })
      } else await page.screenshot({ path: out + name + '.png' })
    }
  } finally {
    await page.close()
  }
}
const views = [
  ['home', '/', 'light', 'en', 1160, 860, 'hero'],
  ['home-dark', '/', 'dark', 'en', 1160, 860, 'hero'],
  ['home-fa', '/', 'dark', 'fa', 1160, 860, 'hero'],
  ['team', '/team', 'light', 'en', 1280, 920],
  ['projects', '/projects', 'light', 'en', 1280, 900],
  ['blog', '/blog', 'light', 'en', 1220, 2100],
  ['palette', '/', 'light', 'en', 1160, 780, 'palette'],
  ['mobile-fa', '/', 'dark', 'fa', 410, 820],
  ['day', '/', 'light', 'en', 1420, 940, 'intro'],
  ['night', '/', 'dark', 'en', 1420, 952, 'intro'],
]
;(async () => {
  const browser = await chromium.launch(launch)
  try {
    const queue = views.filter(
      (v) => !process.argv[2] || process.argv.slice(2).includes(v[0]),
    )
    await Promise.all(
      [1, 2, 3].map(async () => {
        while (queue.length) {
          const v = queue.shift()
          try {
            await capture(browser, ...v)
            const name = v[0]
            if (['home', 'day', 'night', 'blog'].includes(name)) {
              await require('sharp')(out + name + '.png')
                .resize(name === 'blog' ? 1300 : name === 'home' ? 1250 : 1050)
                .webp({ quality: 90 })
                .toFile('stills/' + name + '.webp')
            }
          } catch (err) {
            console.error(v[0], err.message)
            process.exitCode = 1
          }
        }
      }),
    )
  } finally {
    await browser.close()
  }
})()
