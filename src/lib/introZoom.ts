type Rect = readonly [left: number, top: number, width: number, height: number]
type Scene = {
  width: number
  height: number
  rooms: readonly [Rect, Rect]
}

export function introZoom(
  scene: Scene,
  viewportWidth: number,
  viewportHeight: number,
) {
  const [[left, top, , roomHeight], [right, , rightWidth]] = scene.rooms
  const rightEdge = right + rightWidth
  const imageScale = Math.max(
    viewportWidth / scene.width,
    viewportHeight / scene.height,
  )
  const paneWidth = (rightEdge - left) * imageScale
  const fit = (viewportWidth - 16) / paneWidth
  let scale = 1.5
  if (viewportWidth > 896) {
    scale = Math.min(3.8, fit)
  } else if (viewportHeight >= viewportWidth) {
    scale = Math.min(
      viewportWidth / paneWidth,
      Math.max(1.15, Math.min(1.5, fit)),
    )
  }

  return {
    scale,
    x: ((left + rightEdge - scene.width) / 2) * imageScale,
    y: (top + (roomHeight - scene.height) / 2) * imageScale,
  }
}
