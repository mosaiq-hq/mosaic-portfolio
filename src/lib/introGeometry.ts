// Outer edges of the illuminated frames in the final 720 × 1560 video frame.
const artwork = {
  width: 720,
  height: 1560,
  windows: [
    { x: 124, y: 680, width: 190, height: 200 },
    { x: 413, y: 680, width: 190, height: 200 },
  ],
} as const

type Rect = Pick<DOMRectReadOnly, 'x' | 'y' | 'width' | 'height'>

export function introContains(viewport: Rect, rect: Rect) {
  return rect.width > 0 && rect.height > 0 &&
    rect.x >= viewport.x && rect.y >= viewport.y &&
    rect.x + rect.width <= viewport.x + viewport.width &&
    rect.y + rect.height <= viewport.y + viewport.height
}

function centerX(rect: Rect) {
  return rect.x + rect.width / 2
}

function centerY(rect: Rect) {
  return rect.y + rect.height / 2
}

export function introAlignment(
  viewport: Rect,
  videoBox: Rect,
  sourceWidth: number,
  sourceHeight: number,
  portraits: readonly [Rect, Rect],
  positionY = 0.5,
) {
  if (sourceWidth !== artwork.width || sourceHeight !== artwork.height) return

  const [leftWindow, rightWindow] = artwork.windows
  const [leftPortrait, rightPortrait] = portraits
  const inside = (rect: Rect) => introContains(viewport, rect)

  if (!portraits.every(inside) || Math.abs(centerY(leftPortrait) - centerY(rightPortrait)) > 1) return

  // CSS positions the covered image within the unused (negative) space.
  const cover = Math.max(videoBox.width / sourceWidth, videoBox.height / sourceHeight)
  const width = sourceWidth * cover
  const height = sourceHeight * cover
  const start = {
    x: videoBox.x + (videoBox.width - width) / 2,
    y: videoBox.y + (videoBox.height - height) * positionY,
    width,
    height,
  }
  if (!artwork.windows.every((window) => inside({
    x: start.x + window.x * cover,
    y: start.y + window.y * cover,
    width: window.width * cover,
    height: window.height * cover,
  }))) return

  const targetScale = (centerX(rightPortrait) - centerX(leftPortrait)) /
    (centerX(rightWindow) - centerX(leftWindow))
  const targetX = centerX(leftPortrait) - centerX(leftWindow) * targetScale
  const targetY = centerY(leftPortrait) - centerY(leftWindow) * targetScale

  if (targetScale <= 0 || !artwork.windows.every((window) => inside({
    x: targetX + window.x * targetScale,
    y: targetY + window.y * targetScale,
    width: window.width * targetScale,
    height: window.height * targetScale,
  }))) return

  // Tiles outside this projected frame must clear before the video can move.
  const finalFrame = {
    x: targetX - viewport.x,
    y: targetY - viewport.y,
    width: sourceWidth * targetScale,
    height: sourceHeight * targetScale,
  }

  return {
    left: start.x - viewport.x,
    top: start.y - viewport.y,
    width: start.width,
    height: start.height,
    x: targetX - start.x,
    y: targetY - start.y,
    scale: targetScale / cover,
    finalFrame,
  }
}
