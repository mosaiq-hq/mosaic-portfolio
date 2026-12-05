import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import type { RefObject } from 'react'
import dusk from '../../assets/windows/courtyard-dusk.webp'
import sunset from '../../assets/windows/courtyard-sunset.webp'
import { useLanguage } from '../../context/language'
import { useTheme } from '../../context/theme'
import { useIntroCamera } from '../../hooks/useIntroCamera'
import { artwork } from '../../lib/introArtwork'
import { mosaicTilePaths } from '../../lib/mosaicTiles'
import styles from './PortfolioIntro.module.css'

const sessionKey = 'mosaic-home-intro'
const waveDelay = 17
const fadeDuration = 175
const decodeTimeout = 1500
const reducedMotion = '(prefers-reduced-motion: reduce)'

function firstVisit() {
  try {
    return (
      !window.sessionStorage.getItem(sessionKey) &&
      !window.matchMedia(reducedMotion).matches
    )
  } catch {
    return false
  }
}

// True once the browser has decoded `src`, so the zoom never starts on an empty scene.
function useDecoded(src: string, enabled: boolean, onTimeout: () => void) {
  const [decoded, setDecoded] = useState<string | null>(null)

  useEffect(() => {
    if (!enabled) return
    let settled = false
    const image = new Image()
    image.src = src
    const timer = window.setTimeout(() => {
      settled = true
      onTimeout()
    }, decodeTimeout)
    // Even if decoding fails, start the intro rather than hang.
    image
      .decode()
      .catch(() => {})
      .then(() => {
        if (settled) return
        settled = true
        window.clearTimeout(timer)
        setDecoded(src)
      })
    return () => {
      settled = true
      window.clearTimeout(timer)
    }
  }, [src, enabled, onTimeout])

  return decoded === src
}

export function PortfolioIntro({
  teamGrid,
  onReveal,
}: {
  onReveal: (teamTop: number) => void
  teamGrid: RefObject<HTMLDivElement | null>
}) {
  const { language } = useLanguage()
  const { theme } = useTheme()
  const sceneSrc = theme === 'dark' ? dusk : sunset
  const [playing, setPlaying] = useState(firstVisit)
  const [tiles, setTiles] = useState<ReturnType<typeof mosaicTilePaths> | null>(
    null,
  )
  const maskId = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const building = useRef<HTMLDivElement>(null)
  const dismiss = useCallback(() => setPlaying(false), [])
  const ready = useDecoded(sceneSrc, playing, dismiss)

  // Must run before the camera hook: the dialog needs layout to be measured.
  useLayoutEffect(() => {
    const scene = dialog.current
    if (!playing || !scene) return
    try {
      window.sessionStorage.setItem(sessionKey, '1')
    } catch {
      return
    }
    scene.showModal()

    const motion = window.matchMedia(reducedMotion)
    motion.addEventListener('change', dismiss)
    return () => {
      motion.removeEventListener('change', dismiss)
      scene.close()
    }
  }, [playing, dismiss])

  useIntroCamera(playing, dialog, building, teamGrid)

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
    const roomX = artwork.windowCenterX.map(
      (x) => bounds.left + (bounds.width * x) / artwork.width,
    )
    const roomY =
      bounds.top + (bounds.height * artwork.windowCenterY) / artwork.height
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
      onCancel={(event) => {
        event.preventDefault()
        finishIntro()
      }}
      onClick={finishIntro}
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
        data-ready={ready}
        aria-hidden="true"
        onAnimationEnd={breakIntoTiles}
      >
        <div
          className={styles.building}
          ref={building}
          style={{
            backgroundImage: `url(${sceneSrc})`,
            aspectRatio: `${artwork.width} / ${artwork.height}`,
            transform: `translate(-50%, -${(artwork.lift / artwork.height) * 100}%)`,
          }}
        />
      </div>
      <button className={styles.skip}>
        {language === 'fa' ? 'رد کردن مقدمه' : 'Skip intro'}
      </button>
    </dialog>
  )
}
