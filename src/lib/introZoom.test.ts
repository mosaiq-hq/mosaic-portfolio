import { expect, test } from 'vitest'
import { introZoom } from './introZoom'

const scene = {
  width: 1543,
  height: 1019,
  rooms: [
    [605, 466, 148, 118],
    [788, 466, 151, 118],
  ],
} as const

test.each([
  [1440, 900, 3.8],
  [1024, 800, 3.8],
  [1024, 1100, 2.796],
  [390, 844, 1.352],
  [320, 900, 1.15],
  [844, 390, 1.5],
])('preserves the zoom at %i by %i', (width, height, scale) => {
  expect(introZoom(scene, width, height).scale).toBeCloseTo(scale, 3)
})

test('centers the camera on the midpoint of both panes', () => {
  const { x, y } = introZoom(scene, 1440, 900)
  expect(x).toBeCloseTo((0.5 * 1440) / 1543)
  expect(y).toBeCloseTo((15.5 * 1440) / 1543)
})
