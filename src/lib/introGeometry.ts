import { artwork } from './introArtwork'

type Point = { x: number; y: number }
type Bounds = { left: number; top: number; width: number; height: number }

export function introWindowCenters(bounds: Bounds) {
  const y =
    bounds.top + (bounds.height * artwork.windowCenterY) / artwork.height
  const [left, right] = artwork.windowCenterX
  return {
    left: { x: bounds.left + (bounds.width * left) / artwork.width, y },
    right: { x: bounds.left + (bounds.width * right) / artwork.width, y },
  }
}

export function introCameraTransform(
  building: Bounds,
  first: Bounds,
  second: Bounds,
  viewportWidth: number,
) {
  const { left, right } = introWindowCenters(building)
  const firstX = first.left + first.width / 2
  const secondX = second.left + second.width / 2
  const target: Point = {
    x: Math.min(firstX, secondX),
    y:
      firstX <= secondX
        ? first.top + first.height / 2
        : second.top + second.height / 2,
  }
  const span = right.x - left.x
  const targetSpan = Math.abs(secondX - firstX)
  if (span <= 0 || targetSpan <= 0)
    return { x: 0, centeredX: 0, y: 0, scale: 1 }

  const scale = targetSpan / span
  return {
    x: target.x - left.x * scale,
    centeredX: (viewportWidth - (left.x + right.x) * scale) / 2,
    y: target.y - left.y * scale,
    scale,
  }
}
