import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'
import { artwork } from '../lib/introArtwork'

// Scales and moves the artwork so its two windows land exactly on the two
// member portraits. The result is exposed as CSS variables on the scene.
export function useIntroCamera(
  active: boolean,
  scene: RefObject<HTMLElement | null>,
  building: RefObject<HTMLElement | null>,
  teamGrid: RefObject<HTMLElement | null>,
) {
  useLayoutEffect(() => {
    const sceneEl = scene.current
    const buildingEl = building.current
    const grid = teamGrid.current
    if (!active || !sceneEl || !buildingEl || !grid) return

    const [leftPortrait, rightPortrait] = ['baran', 'alireza'].map((slug) =>
      grid.querySelector(`[data-member-portrait="${slug}"]`),
    )
    if (!leftPortrait || !rightPortrait) return

    const [leftX, rightX] = artwork.windowCenterX

    const align = () => {
      const left = leftPortrait.getBoundingClientRect()
      const right = rightPortrait.getBoundingClientRect()
      const x1 = left.left + left.width / 2
      const x2 = right.left + right.width / 2
      const y = left.top + left.height / 2

      // offsetWidth stays in layout pixels while the parent camera is moving.
      const pixel = buildingEl.offsetWidth / artwork.width
      const scale = (x2 - x1) / ((rightX - leftX) * pixel)
      const fromX =
        sceneEl.clientWidth / 2 - (artwork.width / 2 - leftX) * pixel
      const fromY =
        sceneEl.clientHeight * artwork.clearingY +
        (artwork.windowCenterY - artwork.foundationY) * pixel
      const cameraX = x1 - fromX * scale
      const portraitMidpoint = (x1 + x2) / 2

      sceneEl.style.setProperty('--camera-scale', String(scale))
      sceneEl.style.setProperty('--camera-x', `${cameraX}px`)
      sceneEl.style.setProperty(
        '--camera-centered-x',
        `${cameraX + sceneEl.clientWidth / 2 - portraitMidpoint}px`,
      )
      sceneEl.style.setProperty('--camera-y', `${y - fromY * scale}px`)
    }

    align()
    const observer = new ResizeObserver(align)
    observer.observe(sceneEl)
    observer.observe(grid)
    return () => observer.disconnect()
  }, [active, scene, building, teamGrid])
}
