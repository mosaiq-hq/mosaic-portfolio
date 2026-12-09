import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { useLanguage } from '../../context/language'
import { useTheme } from '../../context/theme'
import { introScenes, roomSprite } from '../../data/introArtwork'
import { ApartmentBlackout } from './ApartmentBlackout'
import styles from './PortfolioIntro.module.css'

const reducedMotion = '(prefers-reduced-motion: reduce)'

export function PortfolioIntro() {
  const { language } = useLanguage()
  const { theme } = useTheme()
  const artwork = introScenes[theme]
  const { city } = artwork
  const [roomLeft, roomTop, , roomHeight] = artwork.rooms[0]
  const [rightLeft, , rightWidth] = artwork.rooms[1]
  const [playing, setPlaying] = useState(
    () =>
      typeof window !== 'undefined' &&
      !window.matchMedia(reducedMotion).matches,
  )
  const [loaded, setLoaded] = useState(0)
  const ready = loaded === 3
  const dialog = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    if (ready || !playing) document.getElementById('intro-first-scene')?.remove()
  }, [playing, ready])

  useLayoutEffect(() => {
    const scene = dialog.current
    if (!playing || !scene) return
    const motion = window.matchMedia(reducedMotion)
    const stop = () => setPlaying(false)
    scene.showModal()
    document.documentElement.dataset.intro = 'playing'
    motion.addEventListener('change', stop)
    return () => {
      motion.removeEventListener('change', stop)
      delete document.documentElement.dataset.intro
      scene.close()
    }
  }, [playing])

  useEffect(() => {
    if (!playing || ready) return
    const timer = window.setTimeout(() => setPlaying(false), 3000)
    return () => window.clearTimeout(timer)
  }, [playing, ready])

  function imageLoaded() {
    setLoaded((count) => count + 1)
  }

  function finishIntro() {
    setPlaying(false)
  }

  if (!playing) return null

  return (
    <dialog
      ref={dialog}
      className={styles.scene}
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
            '--window-span': (rightLeft + rightWidth - roomLeft) / artwork.width,
            '--window-offset':
              (roomTop + roomHeight / 2 - artwork.height / 2) / artwork.width,
            '--window-offset-x':
              ((roomLeft + rightLeft + rightWidth) / 2 - artwork.width / 2) /
              artwork.width,
          } as CSSProperties
        }
      >
        <img
          src={roomSprite.src}
          hidden
          alt=""
          onLoad={imageLoaded}
          onError={finishIntro}
        />
        <div className={styles.building}>
          <img
            className={styles.buildingImage}
            src={city}
            alt=""
            onLoad={imageLoaded}
            onError={finishIntro}
          />
          <ApartmentBlackout
            artwork={artwork}
            onLoad={imageLoaded}
            onError={finishIntro}
          />
          {artwork.rooms.map(([left, top, width, height], index) => (
            <div
              key={left}
              className={styles.room}
              style={{
                backgroundImage: `url(${roomSprite.src})`,
                backgroundPosition:
                  index === 0 ? 'left center' : 'right center',
                backgroundSize: `${(roomSprite.width / roomSprite.panelWidth) * 100}% auto`,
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
