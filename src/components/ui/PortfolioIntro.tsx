import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import type { CSSProperties, RefObject } from 'react'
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
import { artwork, lightSwitchTime } from '../../lib/introArtwork'
import { introWindowCenters } from '../../lib/introGeometry'
import { mosaicTilePaths } from '../../lib/mosaicTiles'
import { ApartmentBlackout } from './ApartmentBlackout'
import styles from './PortfolioIntro.module.css'

const sessionKey = 'mosaic-home-intro'
const waveDelay = 17
const fadeDuration = 175
const decodeTimeout = 1500
const reducedMotion = '(prefers-reduced-motion: reduce)'
const zoomDelay = lightSwitchTime(artwork.neighborWindows.length)
const scenes = {
  dark: { building: dusk, blackout: duskBlackout, garden: duskGarden, rooms },
  light: {
    building: sunset,
    blackout: sunsetBlackout,
    garden: sunsetGarden,
    rooms,
  },
}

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

function rememberIntro() {
  try {
    window.sessionStorage.setItem(sessionKey, '1')
  } catch {
    // Playback also works when the browser denies storage writes.
  }
}

export function PortfolioIntro({
  portraits,
  onStageChange,
}: {
  portraits: readonly [
    RefObject<HTMLImageElement | null>,
    RefObject<HTMLImageElement | null>,
  ]
  onStageChange: (stage: 'playing' | 'revealed' | undefined) => void
}) {
  const { language } = useLanguage()
  const { theme } = useTheme()
  const assets = scenes[theme]
  const [playing, setPlaying] = useState(firstVisit)
  const [decoded, setDecoded] = useState<typeof assets | null>(null)
  const [tiles, setTiles] = useState<ReturnType<typeof mosaicTilePaths> | null>(
    null,
  )
  const maskId = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const street = useRef<HTMLDivElement>(null)
  const building = useRef<HTMLDivElement>(null)
  const ready = decoded === assets

  const endIntro = useCallback(
    (reveal: boolean) => {
      dialog.current?.close()
      onStageChange(reveal ? 'revealed' : undefined)
      setPlaying(false)
    },
    [onStageChange],
  )

  useLayoutEffect(() => {
    const scene = dialog.current
    if (!playing || !scene) return
    const motion = window.matchMedia(reducedMotion)
    const stop = () => endIntro(false)
    if (motion.matches) {
      // CSS also respects reduced motion if the preference changes before setup.
      queueMicrotask(stop)
      return
    }

    scene.showModal()
    motion.addEventListener('change', stop)
    return () => {
      motion.removeEventListener('change', stop)
      scene.close()
    }
  }, [playing, endIntro])

  // Start the whole timeline together after decoding the selected theme's layers.
  useEffect(() => {
    if (!playing) return
    let cancelled = false
    const fail = () => {
      if (cancelled) return
      cancelled = true
      window.clearTimeout(timer)
      endIntro(false)
    }
    const timer = window.setTimeout(fail, decodeTimeout)
    Promise.all(
      Object.values(assets).map(async (url) => {
        const image = new Image()
        image.src = url
        await image.decode()
      }),
    ).then(() => {
      if (cancelled || !dialog.current?.open) return
      window.clearTimeout(timer)
      rememberIntro()
      onStageChange('playing')
      setDecoded(assets)
    }, fail)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [assets, playing, endIntro, onStageChange])

  useIntroCamera(playing && ready, street, building, portraits)

  function finishIntro() {
    if (!ready) rememberIntro()
    endIntro(ready)
  }

  function breakIntoTiles() {
    const scene = dialog.current
    const art = building.current
    if (!scene || !art) return
    const { left, right } = introWindowCenters(art.getBoundingClientRect())
    setTiles(
      mosaicTilePaths(
        scene.clientWidth,
        scene.clientHeight,
        [left.x, right.x],
        left.y,
      ),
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
      onClick={(event) => {
        if (event.target === event.currentTarget) finishIntro()
      }}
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
        ref={street}
        className={styles.street}
        data-ready={ready}
        aria-hidden="true"
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) breakIntoTiles()
        }}
        style={
          {
            '--zoom-delay': `${zoomDelay}ms`,
            '--clearing': `${artwork.clearingY * 100}%`,
            '--foundation-ratio': artwork.foundationY / artwork.width,
            '--building-ratio': `${artwork.width} / ${artwork.height}`,
            backgroundImage: `url(${assets.garden})`,
          } as CSSProperties
        }
      >
        <div
          className={styles.building}
          ref={building}
          style={{ backgroundImage: `url(${assets.building})` }}
        >
          {ready && <ApartmentBlackout src={assets.blackout} />}
          <div
            className={styles.rooms}
            style={{
              backgroundImage: `url(${assets.rooms})`,
              left: `${(artwork.rooms.left / artwork.width) * 100}%`,
              top: `${(artwork.rooms.top / artwork.height) * 100}%`,
              width: `${(artwork.rooms.width / artwork.width) * 100}%`,
              height: `${(artwork.rooms.height / artwork.height) * 100}%`,
            }}
          />
        </div>
      </div>
      <button type="button" className={styles.skip} onClick={finishIntro}>
        {language === 'fa' ? 'رد کردن مقدمه' : 'Skip intro'}
      </button>
    </dialog>
  )
}
