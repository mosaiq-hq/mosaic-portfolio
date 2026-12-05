import { expect, test } from 'vitest'
import { artwork, lightSwitchTime } from './introArtwork'
import { introCameraTransform, introWindowCenters } from './introGeometry'

test.each([
  { width: 1440, height: 900, portraitWidth: 340, firstX: 120, secondX: 490 },
  { width: 390, height: 844, portraitWidth: 160, firstX: 208, secondX: 22 },
])(
  'aligns both workrooms at $width × $height in either portrait order',
  ({ width, height, portraitWidth, firstX, secondX }) => {
    const buildingWidth = Math.min(
      width * 1.15,
      height * (width > 896 ? 0.75 : 0.66),
    )
    const building = {
      left: (width - buildingWidth) / 2,
      top:
        height * artwork.clearingY -
        (buildingWidth * artwork.foundationY) / artwork.width,
      width: buildingWidth,
      height: (buildingWidth * artwork.height) / artwork.width,
    }
    const portrait = { top: 132, width: portraitWidth, height: portraitWidth }
    const camera = introCameraTransform(
      building,
      { ...portrait, left: firstX },
      { ...portrait, left: secondX },
      width,
    )
    const { left, right } = introWindowCenters(building)

    expect(camera.x + left.x * camera.scale).toBeCloseTo(
      Math.min(firstX, secondX) + portraitWidth / 2,
    )
    expect(camera.x + right.x * camera.scale).toBeCloseTo(
      Math.max(firstX, secondX) + portraitWidth / 2,
    )
    expect(camera.y + left.y * camera.scale).toBeCloseTo(
      portrait.top + portraitWidth / 2,
    )
    expect(
      camera.centeredX + ((left.x + right.x) / 2) * camera.scale,
    ).toBeCloseTo(width / 2)
  },
)

test('keeps the neighbor and workroom geometry inside the source artwork', () => {
  const {
    width,
    height,
    rooms,
    neighborWindows,
    foundationY,
    windowCenterY,
    windowCenterX,
  } = artwork
  expect(windowCenterY).toBeGreaterThan(rooms.top)
  expect(windowCenterY).toBeLessThan(rooms.top + rooms.height)
  expect(rooms.top + rooms.height).toBeLessThan(foundationY)
  expect(foundationY).toBeLessThan(height)
  for (const x of windowCenterX) {
    expect(x).toBeGreaterThan(rooms.left)
    expect(x).toBeLessThan(rooms.left + rooms.width)
  }
  for (const [left, top, right, bottom] of neighborWindows) {
    expect(left).toBeGreaterThanOrEqual(0)
    expect(top).toBeGreaterThanOrEqual(0)
    expect(right).toBeGreaterThan(left)
    expect(bottom).toBeGreaterThan(top)
    expect(right).toBeLessThanOrEqual(width)
    expect(bottom).toBeLessThanOrEqual(height)
  }
})

test('switches the six neighbors off one at a time and then starts the zoom', () => {
  expect(
    artwork.neighborWindows.map((_, index) => lightSwitchTime(index)),
  ).toEqual([500, 800, 1100, 1400, 1700, 2000])
  expect(lightSwitchTime(artwork.neighborWindows.length)).toBe(2300)
})

test('keeps the original framing when both portraits have the same horizontal center', () => {
  const box = { left: 0, top: 0, width: 400, height: 325 }
  expect(introCameraTransform(box, box, box, 1440)).toEqual({
    x: 0,
    centeredX: 0,
    y: 0,
    scale: 1,
  })
})
