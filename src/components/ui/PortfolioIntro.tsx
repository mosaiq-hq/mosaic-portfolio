import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import type { RefObject } from 'react'
import dusk from '../../assets/windows/apartment-dusk-intro.webp'
import duskBlackout from '../../assets/windows/apartment-dusk-blackout.webp'
import sunset from '../../assets/windows/apartment-sunset-intro.webp'
import sunsetBlackout from '../../assets/windows/apartment-sunset-blackout.webp'
import rooms from '../../assets/windows/apartment-rooms.webp'
import duskGarden from '../../assets/windows/apartment-dusk-garden.webp'
import sunsetGarden from '../../assets/windows/apartment-sunset-garden.webp'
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
const lightsStart = 500
const lightsStep = 300
const zoomDelay = lightsStart + artwork.neighborWindows.length * lightsStep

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

// Wait for all art layers so each light can switch off without flashing.
function useDecoded(
  src: string,
  blackoutSrc: string,
  gardenSrc: string,
  enabled: boolean,
  onFailure: () => void,
) {
  const [decoded, setDecoded] = useState<string | null>(null)

  useEffect(() => {
    if (!enabled) return
    let settled = false
    const timer = window.setTimeout(() => {
      settled = true
      onFailure()
    }, decodeTimeout)
    Promise.all(
      [src, blackoutSrc, gardenSrc, rooms].map((url) => {
        const image = new Image()
        image.src = url
        return image.decode()
      }),
    ).then(
      () => {
        if (settled) return
        settled = true
        window.clearTimeout(timer)
        setDecoded(src)
      },
      () => {
        if (settled) return
        settled = true
        window.clearTimeout(timer)
        onFailure()
      },
    )
    return () => {
      settled = true
      window.clearTimeout(timer)
    }
  }, [src, blackoutSrc, gardenSrc, enabled, onFailure])

  return decoded === src
}

export function PortfolioIntro({
  teamGrid,
  onReveal,
}: {
  onReveal: (teamTop: number, cardLefts: number[]) => void
  teamGrid: RefObject<HTMLDivElement | null>
}) {
  const { language } = useLanguage()
  const { theme } = useTheme()
  const sceneSrc = theme === 'dark' ? dusk : sunset
  const blackoutSrc = theme === 'dark' ? duskBlackout : sunsetBlackout
  const gardenSrc = theme === 'dark' ? duskGarden : sunsetGarden
  const [playing, setPlaying] = useState(firstVisit)
  const [tiles, setTiles] = useState<ReturnType<typeof mosaicTilePaths> | null>(
    null,
  )
  const maskId = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const building = useRef<HTMLDivElement>(null)
  const dismiss = useCallback(() => setPlaying(false), [])
  const ready = useDecoded(sceneSrc, blackoutSrc, gardenSrc, playing, dismiss)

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
    const grid = teamGrid.current
    const teamTop = grid?.getBoundingClientRect().top
    const cardLefts = grid
      ? Array.from(grid.children, (card) => card.getBoundingClientRect().left)
      : []
    dialog.current?.close()
    if (teamTop !== undefined) onReveal(teamTop, cardLefts)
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
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) breakIntoTiles()
        }}
        style={{
          animationDelay: `${zoomDelay}ms`,
          backgroundImage: `url(${gardenSrc})`,
          backgroundPosition: `center ${artwork.clearingY * 100}%`,
        }}
      >
        <div
          className={styles.building}
          ref={building}
          style={{
            backgroundImage: `url(${sceneSrc})`,
            aspectRatio: `${artwork.width} / ${artwork.height}`,
            top: `${artwork.clearingY * 100}%`,
            transform: `translate(-50%, -${(artwork.foundationY / artwork.height) * 100}%)`,
          }}
        >
          {artwork.neighborWindows.map(([left, top, right, bottom], index) => (
            <div
              key={left + ':' + top}
              className={styles.blackout}
              style={{
                backgroundImage: `url(${blackoutSrc})`,
                clipPath: `inset(${(top / artwork.height) * 100}% ${(1 - right / artwork.width) * 100}% ${(1 - bottom / artwork.height) * 100}% ${(left / artwork.width) * 100}%)`,
                animationDelay: `${lightsStart + index * lightsStep}ms`,
              }}
            />
          ))}
          <div
            className={styles.rooms}
            style={{
              backgroundImage: `url(${rooms})`,
              left: `${(artwork.rooms.left / artwork.width) * 100}%`,
              top: `${(artwork.rooms.top / artwork.height) * 100}%`,
              width: `${(artwork.rooms.width / artwork.width) * 100}%`,
              height: `${(artwork.rooms.height / artwork.height) * 100}%`,
            }}
          />
        </div>
      </div>
      <button className={styles.skip}>
        {language === 'fa' ? 'رد کردن مقدمه' : 'Skip intro'}
      </button>
    </dialog>
  )
}
