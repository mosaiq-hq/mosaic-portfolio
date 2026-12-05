import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'
import { introCameraTransform } from '../lib/introGeometry'

export function useIntroCamera(
  active: boolean,
  street: RefObject<HTMLDivElement | null>,
  building: RefObject<HTMLDivElement | null>,
  portraits: readonly [
    RefObject<HTMLImageElement | null>,
    RefObject<HTMLImageElement | null>,
  ],
) {
  const [firstPortrait, secondPortrait] = portraits

  useLayoutEffect(() => {
    const streetEl = street.current
    const buildingEl = building.current
    const first = firstPortrait.current
    const second = secondPortrait.current
    if (!active || !streetEl || !buildingEl || !first || !second) return

    const align = () => {
      // Read the resolved CSS layout in local coordinates, before camera transforms.
      const layout = getComputedStyle(buildingEl)
      const camera = introCameraTransform(
        {
          left: parseFloat(layout.left),
          top: parseFloat(layout.top),
          width: parseFloat(layout.width),
          height: parseFloat(layout.height),
        },
        first.getBoundingClientRect(),
        second.getBoundingClientRect(),
        streetEl.clientWidth,
      )
      streetEl.style.setProperty('--camera-scale', String(camera.scale))
      streetEl.style.setProperty('--camera-x', `${camera.x}px`)
      streetEl.style.setProperty('--camera-centered-x', `${camera.centeredX}px`)
      streetEl.style.setProperty('--camera-y', `${camera.y}px`)
    }

    align()
    const observer = new ResizeObserver(align)
    for (const element of [streetEl, buildingEl, first, second]) {
      observer.observe(element)
    }
    return () => observer.disconnect()
  }, [active, street, building, firstPortrait, secondPortrait])
}
