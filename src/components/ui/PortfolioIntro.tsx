import { useCallback, useId, useLayoutEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import introMp4 from '../../assets/intro/mosaic-intro.mp4'
import introWebm from '../../assets/intro/mosaic-intro.webm'
import { useLanguage } from '../../context/language'
import { introAlignment, introContains } from '../../lib/introGeometry'
import { mosaicTilePaths } from '../../lib/mosaicTiles'
import styles from './PortfolioIntro.module.css'

const sessionKey = 'mosaic-home-intro'
const reducedMotion = '(prefers-reduced-motion: reduce)'
const playbackTimeout = 3000
const tileStagger = 15
const tileFade = 32
const edgeDelay = 18
const edgeStagger = 9
const alignmentDuration = 100
const revealTimeoutBuffer = 250
const pageRestoreDuration = 400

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
  homeSections,
  teamGrid,
}: {
  homeHeading: RefObject<HTMLHeadingElement | null>
  homeSections: RefObject<HTMLDivElement | null>
  teamGrid: RefObject<HTMLDivElement | null>
}) {
  const { language } = useLanguage()
  const [isIntroVisible, setIntroVisible] = useState(firstVisit)
  const [tiles, setTiles] = useState<ReturnType<typeof mosaicTilePaths> | null>(null)
  const maskId = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const showHeadingFocus = useRef(false)
  const restorePage = useRef<((animate: boolean) => void) | null>(null)
  const moveVideo = useRef<(() => void) | null>(null)
  const stopRestoration = useRef<(() => void) | null>(null)

  useLayoutEffect(() => () => stopRestoration.current?.(), [])

  const dismiss = useCallback(() => {
    restorePage.current?.(false)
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

  const finishReveal = useCallback(() => {
    restorePage.current?.(!window.matchMedia(reducedMotion).matches)
    dismiss()
  }, [dismiss])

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
    let alignment: Animation | undefined

    const trackProgress = () => {
      if (revealing || player.currentTime <= previousTime) return
      previousTime = player.currentTime
      window.clearTimeout(timeout)
      timeout = window.setTimeout(dismiss, playbackTimeout)
    }

    function handleEnded() {
      if (!scene?.open || !player || revealing) return
      if (motion.matches) {
        dismiss()
        return
      }
      revealing = true
      const width = scene.clientWidth
      const height = scene.clientHeight
      let paths: ReturnType<typeof mosaicTilePaths> | undefined
      const grid = teamGrid.current
      const left = grid?.querySelector('[data-member-portrait="baran"]')
      const right = grid?.querySelector('[data-member-portrait="alireza"]')
      if (left && right) {
        const viewport = scene.getBoundingClientRect()
        const videoBox = player.getBoundingClientRect()
        const [, positionY] = getComputedStyle(player).objectPosition.split(' ')
        const measure = () => [left.getBoundingClientRect(), right.getBoundingClientRect()] as const
        let portraits = measure()
        const hero = homeHeading.current?.closest('section')
        const sections = homeSections.current
        if (hero && sections && !hero.hidden && window.scrollY === 0 &&
            !portraits.every((rect) => introContains(viewport, rect))) {
          hero.hidden = true
          portraits = measure()
          restorePage.current = (animate) => {
            const from = sections.getBoundingClientRect().top
            hero.hidden = false
            restorePage.current = null
            if (!animate) return

            const distance = from - sections.getBoundingClientRect().top
            const timing = { duration: pageRestoreDuration, easing: 'cubic-bezier(0.3, 0, 0.2, 1)' }
            const animations = [
              sections.animate([{ transform: `translateY(${distance}px)` }, { transform: 'none' }], timing),
              hero.animate([{ opacity: 0 }, { opacity: 1 }], timing),
            ]
            const restoration = new AbortController()
            const restorationOptions = { signal: restoration.signal }
            const cleanup = () => {
              restoration.abort()
              stopRestoration.current = null
            }
            const stop = () => {
              animations.forEach((animation) => animation.cancel())
              cleanup()
            }
            stopRestoration.current = stop
            window.addEventListener('keydown', (event) => {
              if (event.key === 'Escape') stop()
            }, restorationOptions)
            window.addEventListener('resize', stop, restorationOptions)
            window.addEventListener('pagehide', stop, restorationOptions)
            motion.addEventListener('change', stop, restorationOptions)
            void Promise.allSettled(animations.map((animation) => animation.finished)).then(cleanup)
          }
        }
        const frame = introAlignment(
          viewport,
          videoBox,
          player.videoWidth,
          player.videoHeight,
          portraits,
          Number.parseFloat(positionY) / 100,
        )
        if (frame) {
          paths = mosaicTilePaths(width, height, width / 2, height / 2, frame.finalFrame)
          // Start with the same cover projection, with clipping handled by the media layer.
          Object.assign(player.style, {
            position: 'absolute',
            left: `${frame.left}px`,
            top: `${frame.top}px`,
            width: `${frame.width}px`,
            height: `${frame.height}px`,
            transformOrigin: 'top left',
          })
          moveVideo.current = () => {
            alignment = player.animate([
              { transform: 'none' },
              { transform: `translate(${frame.x}px, ${frame.y}px) scale(${frame.scale})` },
            ], { duration: alignmentDuration, easing: 'ease-out', fill: 'forwards' })
          }
          if (!paths.edges.length) moveVideo.current()
          window.addEventListener('resize', dismiss, options)
        } else {
          restorePage.current?.(false)
        }
      }

      paths ??= mosaicTilePaths(width, height, width / 2, height / 2)
      const duration = (paths.batches.length - 1) * tileStagger + tileFade
      window.clearTimeout(timeout)
      timeout = window.setTimeout(finishReveal, duration + revealTimeoutBuffer)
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
      restorePage.current?.(false)
      moveVideo.current = null
      alignment?.cancel()
      player.pause()
      scene.close()

      // Release the selected resource after unmount. Strict Mode can reuse this node.
      queueMicrotask(() => {
        if (player.isConnected) return
        player.replaceChildren()
        player.load()
      })
    }
  }, [isIntroVisible, dismiss, finishReveal, homeHeading, homeSections, teamGrid])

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
                {tiles.edges.map((path, index) => (
                  <path
                    key={index}
                    d={path}
                    className={styles.tiles}
                    style={{
                      animationDelay: `${edgeDelay + index * edgeStagger}ms`,
                      animationDuration: `${tileFade}ms`,
                    }}
                    onAnimationEnd={index === tiles.edges.length - 1 ? () => moveVideo.current?.() : undefined}
                  />
                ))}
                {tiles.batches.map((path, index) => (
                  <path
                    key={index}
                    d={path}
                    className={styles.tiles}
                    style={{
                      animationDelay: `${index * tileStagger}ms`,
                      animationDuration: `${tileFade}ms`,
                    }}
                    onAnimationEnd={index === tiles.batches.length - 1 ? finishReveal : undefined}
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
