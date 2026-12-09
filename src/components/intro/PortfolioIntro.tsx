import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import roomSprite from '../../assets/windows/apartment-rooms.webp'
import { useLanguage } from '../../context/language'
import { useTheme } from '../../context/theme'
import { introZoom } from '../../lib/introZoom'
import { scenes } from './scenes'
import styles from './PortfolioIntro.module.css'

const reducedMotion = '(prefers-reduced-motion: reduce)'

export function PortfolioIntro() {
  const { language } = useLanguage()
  const { theme } = useTheme()
  const { video, mobileVideo, poster, width, height, rooms } = scenes[theme]
  const [playing, setPlaying] = useState(
    () =>
      typeof window !== 'undefined' &&
      !window.matchMedia(reducedMotion).matches,
  )
  const [zoom, setZoom] = useState<ReturnType<typeof introZoom>>()
  const dialog = useRef<HTMLDialogElement>(null)
  const player = useRef<HTMLVideoElement>(null)

  useLayoutEffect(() => {
    const scene = dialog.current
    if (!playing || !scene) return
    const motion = window.matchMedia(reducedMotion)
    const stop = () => setPlaying(false)
    scene.showModal()
    document.documentElement.dataset.intro = 'playing'
    motion.addEventListener('change', stop)
    window.addEventListener('resize', stop)
    return () => {
      motion.removeEventListener('change', stop)
      window.removeEventListener('resize', stop)
      delete document.documentElement.dataset.intro
      scene.close()
    }
  }, [playing])

  useEffect(() => {
    if (!playing || zoom) return
    const startupTimer = window.setTimeout(() => {
      if (
        (player.current?.readyState ?? 0) < HTMLMediaElement.HAVE_FUTURE_DATA
      ) {
        setPlaying(false)
      }
    }, 2800)
    const playbackTimer = window.setTimeout(() => setPlaying(false), 4500)
    return () => {
      window.clearTimeout(startupTimer)
      window.clearTimeout(playbackTimer)
    }
  }, [playing, zoom])

  if (!playing) return null
  const [webm, mp4] = window.matchMedia('(max-width: 896px)').matches
    ? mobileVideo
    : video
  const stop = () => setPlaying(false)

  return (
    <dialog
      ref={dialog}
      className={styles.scene}
      data-zoom={Boolean(zoom)}
      aria-label={language === 'fa' ? 'مقدمهٔ موزاییک' : 'Mosaic introduction'}
      onCancel={(event) => {
        event.preventDefault()
        stop()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) stop()
      }}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) stop()
      }}
    >
      <div
        className={styles.street}
        aria-hidden="true"
        style={
          {
            '--ratio': width / height,
            '--x': `${zoom?.x ?? 0}px`,
            '--y': `${zoom?.y ?? 0}px`,
            '--scale': zoom?.scale ?? 1,
          } as CSSProperties
        }
      >
        <div className={styles.building}>
          <video
            ref={player}
            poster={poster}
            autoPlay
            muted
            playsInline
            onEnded={() =>
              setZoom(
                introZoom(scenes[theme], window.innerWidth, window.innerHeight),
              )
            }
            onError={(event) => {
              // A source can fail while the browser is trying the next one.
              if (event.target === event.currentTarget) stop()
            }}
          >
            <source src={webm} type="video/webm" />
            <source src={mp4} type="video/mp4" />
          </video>
          {rooms.map(([left, top, roomWidth, roomHeight]) => (
            <div
              key={left}
              className={styles.room}
              style={{
                backgroundImage: `url(${roomSprite})`,
                left: `${(left / width) * 100}%`,
                top: `${(top / height) * 100}%`,
                width: `${(roomWidth / width) * 100}%`,
                height: `${(roomHeight / height) * 100}%`,
              }}
            />
          ))}
        </div>
      </div>
      <button type="button" className={styles.skip} onClick={stop}>
        {language === 'fa' ? 'رد کردن مقدمه' : 'Skip intro'}
      </button>
    </dialog>
  )
}
