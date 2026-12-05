import darkBlackout from '../../assets/windows/apartment-dark-blackout.webp'
import lightBlackout from '../../assets/windows/apartment-light-blackout.webp'
import { useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import darkCity from '../../assets/windows/apartment-dark-city.webp'
import lightCity from '../../assets/windows/apartment-light-city.webp'
import rooms from '../../assets/windows/apartment-rooms.webp'
import { useLanguage } from '../../context/language'
import { useTheme } from '../../context/theme'
import { introArtwork } from '../../data/introArtwork'
import { ApartmentBlackout } from './ApartmentBlackout'
import styles from './PortfolioIntro.module.css'

const reducedMotion = '(prefers-reduced-motion: reduce)'
const blackouts = { dark: darkBlackout, light: lightBlackout }
const cityBackdrops = { dark: darkCity, light: lightCity }

export function PortfolioIntro() {
  const { language } = useLanguage()
  const { theme } = useTheme()
  const artwork = introArtwork[theme]
  const city = cityBackdrops[theme]
  const [roomLeft, roomTop, , roomHeight] = artwork.rooms[0]
  const [rightLeft, , rightWidth] = artwork.rooms[1]
  const [playing, setPlaying] = useState(
    () =>
      typeof window !== 'undefined' &&
      !window.matchMedia(reducedMotion).matches,
  )
  const [loadedCity, setLoadedCity] = useState<string>()
  const ready = loadedCity === city
  const dialog = useRef<HTMLDialogElement>(null)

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
            '--building-ratio': `${artwork.width} / ${artwork.height}`,
            '--window-offset':
              (roomTop + roomHeight / 2 - artwork.height / 2) / artwork.width,
            '--window-offset-x':
              ((roomLeft + rightLeft + rightWidth) / 2 - artwork.width / 2) /
              artwork.width,
          } as CSSProperties
        }
      >
        <div className={styles.building}>
          <img
            className={styles.buildingImage}
            key={city}
            src={city}
            alt=""
            onLoad={() => setLoadedCity(city)}
            onError={() => setPlaying(false)}
          />
          <ApartmentBlackout src={blackouts[theme]} artwork={artwork} />
          {artwork.rooms.map(([left, top, width, height], index) => (
            <div
              key={left}
              className={styles.room}
              style={{
                backgroundImage: `url(${rooms})`,
                backgroundPosition:
                  index === 0 ? 'left center' : 'right center',
                backgroundSize: `${(942 / 426) * 100}% auto`,
                left: `${(left / artwork.width) * 100}%`,
                top: `${(top / artwork.height) * 100}%`,
                width: `${(width / artwork.width) * 100}%`,
                height: `${(height / artwork.height) * 100}%`,
              }}
            />
          ))}
        </div>
      </div>
      <button type="button" className={styles.skip} onClick={finishIntro}>
        {language === 'fa' ? 'رد کردن مقدمه' : 'Skip intro'}
      </button>
    </dialog>
  )
}
