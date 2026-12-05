import { useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import dusk from '../../assets/windows/apartment-dusk-intro.webp'
import duskBlackout from '../../assets/windows/apartment-dusk-blackout.webp'
import sunset from '../../assets/windows/apartment-sunset-intro.webp'
import sunsetBlackout from '../../assets/windows/apartment-sunset-blackout.webp'
import rooms from '../../assets/windows/apartment-rooms.webp'
import duskGarden from '../../assets/windows/apartment-dusk-garden.webp'
import sunsetGarden from '../../assets/windows/apartment-sunset-garden.webp'
import { useLanguage } from '../../context/language'
import { useTheme } from '../../context/theme'
import { artwork } from '../../data/introArtwork'
import { ApartmentBlackout } from './ApartmentBlackout'
import styles from './PortfolioIntro.module.css'

const sessionKey = 'mosaic-home-intro'
const reducedMotion = '(prefers-reduced-motion: reduce)'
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

export function PortfolioIntro() {
  const { language } = useLanguage()
  const { theme } = useTheme()
  const assets = scenes[theme]
  const [playing, setPlaying] = useState(firstVisit)
  const [loadedBuilding, setLoadedBuilding] = useState<string>()
  const dialog = useRef<HTMLDialogElement>(null)
  const ready = loadedBuilding === assets.building

  useLayoutEffect(() => {
    const scene = dialog.current
    if (!playing || !scene) return
    const motion = window.matchMedia(reducedMotion)
    const stop = () => setPlaying(false)
    if (motion.matches) {
      queueMicrotask(stop)
      return
    }

    scene.showModal()
    motion.addEventListener('change', stop)
    return () => {
      motion.removeEventListener('change', stop)
      scene.close()
    }
  }, [playing])

  function finishIntro() {
    rememberIntro()
    setPlaying(false)
  }

  if (!playing) return null

  return (
    <dialog
      ref={dialog}
      className={styles.scene}
      data-portfolio-intro
      data-ready={ready}
      aria-label={language === 'fa' ? 'مقدمهٔ موزاییک' : 'Mosaic introduction'}
      onCancel={(event) => {
        event.preventDefault()
        finishIntro()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) finishIntro()
      }}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) finishIntro()
      }}
    >
      <div
        className={styles.street}
        aria-hidden="true"
        style={
          {
            '--clearing': `${artwork.clearingY * 100}%`,
            '--foundation-ratio': artwork.foundationY / artwork.width,
            '--building-ratio': `${artwork.width} / ${artwork.height}`,
            '--window-offset':
              (artwork.foundationY - artwork.windowCenterY) / artwork.width,
            backgroundImage: `url(${assets.garden})`,
          } as CSSProperties
        }
      >
        <div className={styles.building}>
          <img
            key={assets.building}
            className={styles.buildingImage}
            src={assets.building}
            alt=""
            onLoad={() => {
              rememberIntro()
              setLoadedBuilding(assets.building)
            }}
            onError={() => setPlaying(false)}
          />
          <ApartmentBlackout src={assets.blackout} />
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
