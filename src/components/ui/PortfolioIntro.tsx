import { useLayoutEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { useLanguage } from '../../context/language'
import styles from './PortfolioIntro.module.css'

const sessionKey = 'mosaic-home-intro'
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

export function PortfolioIntro({
  teamGrid,
}: {
  teamGrid: RefObject<HTMLDivElement | null>
}) {
  const { language } = useLanguage()
  const [playing, setPlaying] = useState(firstVisit)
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
      scene.style.setProperty('--left-x', `${x1}px`)
      scene.style.setProperty('--right-x', `${x2}px`)
      scene.style.setProperty('--window-y', `${y}px`)
      scene.style.setProperty(
        '--pane-radius',
        `${Math.min(left.width, 88 * pixel * scale) * 0.47}px`,
      )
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

  if (!playing) return null

  return (
    <dialog
      ref={dialog}
      className={styles.scene}
      aria-label={language === 'fa' ? 'مقدمهٔ موزاییک' : 'Mosaic introduction'}
      onCancel={() => setPlaying(false)}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setPlaying(false)
      }}
    >
      <div className={styles.street} aria-hidden="true">
        <div className={styles.building} ref={building} />
      </div>
      <button className={styles.skip} onClick={() => setPlaying(false)}>
        {language === 'fa' ? 'رد کردن مقدمه' : 'Skip intro'}
      </button>
    </dialog>
  )
}
