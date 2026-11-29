import { useId, useLayoutEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { useLanguage } from '../../context/language'
import { mosaicTilePaths } from '../../lib/mosaicTiles'
import styles from './PortfolioIntro.module.css'

const sessionKey = 'mosaic-home-intro'
const waveDelay = 14
const fadeDuration = 160
const reducedMotion = '(prefers-reduced-motion: reduce)'

function firstVisit() {
  try {
    // Automated browsers (Lighthouse, tests) skip the decorative intro.
    if (typeof navigator !== 'undefined' && navigator.webdriver) return false

    return (
      !window.sessionStorage.getItem(sessionKey) &&
      !window.matchMedia(reducedMotion).matches
    )
  } catch {
    return false
  }
}

export function PortfolioIntro({
  teamGrid,
  onReveal,
}: {
  onReveal: (teamTop: number) => void
  teamGrid: RefObject<HTMLDivElement | null>
}) {
  const { language } = useLanguage()
  const [playing, setPlaying] = useState(firstVisit)
  const [tiles, setTiles] = useState<ReturnType<typeof mosaicTilePaths> | null>(
    null,
  )
  const maskId = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const building = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const scene = dialog.current
    const art = building.current
    const grid = teamGrid.current
    if (!playing || !scene || !art || !grid) return
    try {
      window.sessionStorage.setItem(sessionKey, '1')
    } catch {
      return
    }
    scene.showModal()
    const baran = grid.querySelector<HTMLImageElement>(
      '[data-member-portrait="baran"]',
    )
    const alireza = grid.querySelector<HTMLImageElement>(
      '[data-member-portrait="alireza"]',
    )

    const alignRooms = () => {
      if (!baran || !alireza) return
      const left = baran.getBoundingClientRect()
      const right = alireza.getBoundingClientRect()
      const x1 = left.left + left.width / 2
      const x2 = right.left + right.width / 2
      const y = left.top + left.height / 2
      // Window centers in the source artwork are (265, 186) and (375, 186).
      // offsetWidth stays in layout pixels while the parent camera is moving.
      const pixel = art.offsetWidth / 640
      const scale = (x2 - x1) / (110 * pixel)
      const fromX = scene.clientWidth / 2 - 55 * pixel
      const fromY = scene.clientHeight / 2 + 6 * pixel
      scene.style.setProperty('--camera-scale', String(scale))
      scene.style.setProperty('--camera-x', `${x1 - fromX * scale}px`)
      scene.style.setProperty('--camera-y', `${y - fromY * scale}px`)
    }

    alignRooms()
    const observer = new ResizeObserver(alignRooms)
    observer.observe(scene)
    observer.observe(grid)
    const motion = window.matchMedia(reducedMotion)
    const dismiss = () => setPlaying(false)
    motion.addEventListener('change', dismiss)
    return () => {
      motion.removeEventListener('change', dismiss)
      observer.disconnect()
      scene.close()
    }
  }, [playing, teamGrid])

  function finishIntro() {
    const teamTop = teamGrid.current?.getBoundingClientRect().top
    dialog.current?.close()
    if (teamTop !== undefined) onReveal(teamTop)
    setPlaying(false)
  }

  function breakIntoTiles() {
    const scene = dialog.current
    const art = building.current
    if (!scene || !art) return
    const bounds = art.getBoundingClientRect()
    const roomX = [265, 375].map((x) => bounds.left + (bounds.width * x) / 640)
    const roomY = bounds.top + (bounds.height * 186) / 520
    setTiles(
      mosaicTilePaths(scene.clientWidth, scene.clientHeight, roomX, roomY),
    )
  }

  if (!playing) return null

  return (
    <dialog
      ref={dialog}
      className={styles.scene}
      aria-label={language === 'fa' ? 'مقدمهٔ موزاییک' : 'Mosaic introduction'}
      onCancel={() => setPlaying(false)}
      style={tiles ? { maskImage: `url(#${maskId})` } : undefined}
    >
      {tiles && (
        <svg
          width="0"
          height="0"
          aria-hidden="true"
          className={styles.maskDefinition}
        >
          <defs>
            <mask
              id={maskId}
              maskUnits="objectBoundingBox"
              x="0"
              y="0"
              width="1"
              height="1"
              maskContentUnits="objectBoundingBox"
            >
              <g
                transform={`scale(${1 / tiles.columns} ${1 / tiles.rows})`}
                fill="white"
                shapeRendering="crispEdges"
              >
                {tiles.batches.map((path, index) => (
                  <path
                    key={index}
                    d={path}
                    className={styles.tiles}
                    onAnimationEnd={
                      index === tiles.batches.length - 1
                        ? finishIntro
                        : undefined
                    }
                    style={{
                      animationDelay: `${index * waveDelay}ms`,
                      animationDuration: `${fadeDuration}ms`,
                    }}
                  />
                ))}
              </g>
            </mask>
          </defs>
        </svg>
      )}
      <div
        className={styles.street}
        aria-hidden="true"
        onAnimationEnd={breakIntoTiles}
      >
        <div className={styles.building} ref={building} />
      </div>
      <button className={styles.skip} onClick={() => setPlaying(false)}>
        {language === 'fa' ? 'رد کردن مقدمه' : 'Skip intro'}
      </button>
    </dialog>
  )
}