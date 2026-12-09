import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import type { Plugin } from 'vite'

function preloadIntroArtwork(): Plugin {
  let base = '/'

  return {
    name: 'mosaic-preload-intro-artwork',
    apply: 'build',
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, { bundle }) {
        const artwork = (name: string) =>
          Object.values(bundle ?? {}).find(
            (file) => file.type === 'asset' && file.names.includes(name),
          )?.fileName
        const light = [
          artwork('apartment-light-city.avif'),
          artwork('apartment-light-blackout.avif'),
        ]
        const dark = [
          artwork('apartment-dark-city.avif'),
          artwork('apartment-dark-blackout.avif'),
        ]
        const rooms = artwork('apartment-rooms.webp')
        // The video intro on PR #44 will need its own resource selection.
        if (!rooms || [...light, ...dark].some((file) => !file)) return

        const script = `<script>(() => {
  const base = ${JSON.stringify(base)}
  const home = new URL(base, location.origin).pathname
  if ((location.pathname !== home && location.pathname !== home.slice(0, -1)) ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return
  let theme
  try { theme = localStorage.getItem('mosaic-theme') } catch {}
  const dark = theme === 'dark' ||
    (theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches)
  const [city, ...layers] = dark ? ${JSON.stringify([...dark, rooms])} : ${JSON.stringify([...light, rooms])}
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  const firstScene = document.createElement('img')
  firstScene.id = 'intro-first-scene'
  firstScene.alt = ''
  firstScene.setAttribute('aria-hidden', 'true')
  firstScene.fetchPriority = 'high'
  firstScene.style.cssText = 'position:fixed;inset:0;width:100%;height:100dvh;object-fit:cover;pointer-events:none;z-index:1;background:var(--page-bg,' + (dark ? '#24151d' : '#fbf3e3') + ')'
  firstScene.src = base + city
  for (const file of layers) {
    const hint = document.createElement('link')
    hint.rel = 'preload'
    hint.as = 'image'
    hint.href = base + file
    hint.fetchPriority = 'low'
    document.head.append(hint)
  }
  // The head script runs before the parser has created the body.
  const mount = new MutationObserver(() => {
    if (!document.body) return
    mount.disconnect()
    document.body.prepend(firstScene)
  })
  mount.observe(document.documentElement, { childList: true })
  setTimeout(() => { mount.disconnect(); firstScene.remove() }, 10000)
})()</script>`
        return html.replace(/<meta charset=[^>]+>/i, (charset) => `${charset}\n    ${script}`)
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [tanstackRouter({ target: 'react' }), react(), preloadIntroArtwork()],
  test: {
    // Load the development exports so memory routers can opt into client navigation.
    server: { deps: { inline: ['@tanstack/react-router', '@tanstack/router-core'] } },
  },
})

