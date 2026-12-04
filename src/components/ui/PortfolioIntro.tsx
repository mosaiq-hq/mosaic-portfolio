import { useCallback, useId, useLayoutEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import introMp4 from '../../assets/intro/mosaic-intro.mp4'
import introWebm from '../../assets/intro/mosaic-intro.webm'
import { useLanguage } from '../../context/language'
import { mosaicTilePaths } from '../../lib/mosaicTiles'
import styles from './PortfolioIntro.module.css'

const sessionKey = 'mosaic-home-intro'
const reducedMotion = '(prefers-reduced-motion: reduce)'
const playbackTimeout = 3000
const tileStagger = 25
const tileFade = 200
const revealTimeoutBuffer = 250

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

export function PortfolioIntro({
  homeHeading,
}: {
  homeHeading: RefObject<HTMLHeadingElement | null>
}) {
  const { language } = useLanguage()
  const [isIntroVisible, setIntroVisible] = useState(firstVisit)
  const [tiles, setTiles] = useState<ReturnType<typeof mosaicTilePaths> | null>(null)
  const maskId = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const showHeadingFocus = useRef(false)

  const dismiss = useCallback(() => {
    const scene = dialog.current
    if (scene?.open) {
      scene.close()
      // Native dialog restores the previous focus. On a direct visit it may be the body.
      if (document.activeElement === document.body || !document.activeElement) {
        homeHeading.current?.focus({
          preventScroll: true,
          focusVisible: showHeadingFocus.current,
        })
      }
    }
    setIntroVisible(false)
  }, [homeHeading])

  useLayoutEffect(() => {
    const scene = dialog.current
    const player = video.current
    if (!isIntroVisible || !scene || !player) return

    function dismissAfterSetup() {
      const timeout = window.setTimeout(dismiss)
      return () => window.clearTimeout(timeout)
    }

    const motion = window.matchMedia(reducedMotion)
    if (motion.matches) {
      return dismissAfterSetup()
    }

    try {
      window.sessionStorage.setItem(sessionKey, '1')
      scene.showModal()
    } catch {
      return dismissAfterSetup()
    }

    const listeners = new AbortController()
    const options = { signal: listeners.signal }
    let previousTime = player.currentTime
    let timeout = window.setTimeout(dismiss, playbackTimeout)
    let revealing = false

    const trackProgress = () => {
      if (revealing || player.currentTime <= previousTime) return
      previousTime = player.currentTime
      window.clearTimeout(timeout)
      timeout = window.setTimeout(dismiss, playbackTimeout)
    }

    function handleEnded() {
      if (!scene?.open || revealing) return
      if (motion.matches) {
        dismiss()
        return
      }
      revealing = true
      const width = scene.clientWidth
      const height = scene.clientHeight
      const paths = mosaicTilePaths(width, height, width / 2, height / 2)
      const duration = (paths.batches.length - 1) * tileStagger + tileFade

      window.clearTimeout(timeout)
      timeout = window.setTimeout(dismiss, duration + revealTimeoutBuffer)
      setTiles(paths)
    }

    motion.addEventListener('change', dismiss, options)
    player.addEventListener('timeupdate', trackProgress, options)
    player.addEventListener('ended', handleEnded, options)
    player.addEventListener('error', dismiss, options)
    // The browser tries the next source if the first fails to load.
    player.lastElementChild?.addEventListener('error', dismiss, options)
    void player.play().catch(() => {
      if (!listeners.signal.aborted) dismiss()
    })

    return () => {
      listeners.abort()
      window.clearTimeout(timeout)
      player.pause()
      scene.close()

      // Release the selected resource after unmount. Strict Mode can reuse this node.
      queueMicrotask(() => {
        if (player.isConnected) return
        player.replaceChildren()
        player.load()
      })
    }
  }, [isIntroVisible, dismiss])

  if (!isIntroVisible) return null

  return (
    <dialog
      ref={dialog}
      className={styles.scene}
      aria-label={language === 'fa' ? 'مقدمهٔ موزاییک' : 'Mosaic introduction'}
      onKeyDown={() => {
        showHeadingFocus.current = true
      }}
      onCancel={(event) => {
        event.preventDefault()
        showHeadingFocus.current = true
        dismiss()
      }}
      onClick={(event) => {
        // Keyboard and assistive-technology activation has no pointer click count.
        showHeadingFocus.current = event.detail === 0
        dismiss()
      }}
    >
      {tiles && (
        <svg width="0" height="0" aria-hidden="true" className={styles.maskDefinition}>
          <defs>
            <mask
              id={maskId}
              x="0"
              y="0"
              width="1"
              height="1"
              maskUnits="objectBoundingBox"
              maskContentUnits="objectBoundingBox"
            >
              <g transform={`scale(${1 / tiles.columns} ${1 / tiles.rows})`} fill="white" shapeRendering="crispEdges">
                {tiles.batches.map((path, index) => (
                  <path
                    key={index}
                    d={path}
                    className={styles.tiles}
                    style={{
                      animationDelay: `${index * tileStagger}ms`,
                      animationDuration: `${tileFade}ms`,
                    }}
                    onAnimationEnd={index === tiles.batches.length - 1 ? dismiss : undefined}
                  />
                ))}
              </g>
            </mask>
          </defs>
        </svg>
      )}
      <div className={styles.media} style={tiles ? { maskImage: `url(#${maskId})` } : undefined}>
        <video
          ref={video}
          className={styles.video}
          muted
          playsInline
          preload="none"
          aria-hidden="true"
        >
          <source src={introWebm} type="video/webm" />
          <source src={introMp4} type="video/mp4" />
        </video>
      </div>
      <button type="button" className={styles.skip}>
        {language === 'fa' ? 'رد کردن مقدمه' : 'Skip intro'}
      </button>
    </dialog>
  )
}
