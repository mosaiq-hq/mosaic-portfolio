import { expect, test } from 'vitest'
import { introAlignment } from './introGeometry'

test.each([0.5, 0.47])('projects a cover crop at vertical position %s into the measured portrait centers', (positionY) => {
  const scene = { x: 15, y: 0, width: 768, height: 1024 }
  const left = { x: 48, y: 608, width: 326, height: 326 }
  const right = { ...left, x: 424 }
  const frame = introAlignment(scene, scene, 720, 1560, [left, right], positionY)
  expect(frame).toBeDefined()
  if (!frame) return

  expect(frame.left).toBeCloseTo(0)
  expect(frame.top).toBeCloseTo((1024 - 1560 * 768 / 720) * positionY)
  const finalScale = frame.width * frame.scale / 720
  expect(scene.x + frame.left + frame.x + 219 * finalScale).toBeCloseTo(211)
  expect(scene.x + frame.left + frame.x + 508 * finalScale).toBeCloseTo(587)
  expect(scene.y + frame.top + frame.y + 780 * finalScale).toBeCloseTo(771)
})

test('reports the smaller frame for the mask and rejects unseen portraits', () => {
  const scene = { x: 0, y: 0, width: 390, height: 844 }
  const left = { x: 28, y: 490, width: 151, height: 151 }
  const right = { ...left, x: 211 }
  const frame = introAlignment(scene, scene, 720, 1560, [left, right])
  expect(frame?.finalFrame.y).toBeGreaterThan(0)
  expect(introAlignment(scene, scene, 720, 1560, [left, { ...right, y: 720 }])).toBeUndefined()
})
