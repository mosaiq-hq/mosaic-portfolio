import { expect, test } from 'vitest'
import { mosaicTilePaths } from './mosaicTiles'

test.each([
  [1440, 900],
  [390, 844],
])('covers a %i × %i viewport once, in small batches', (width, height) => {
  const { columns, rows, batches } = mosaicTilePaths(
    width,
    height,
    width / 2,
    height / 2,
  )
  const cells = batches.map((path) => path.match(/M\d+ \d+h1v1h-1z/g) ?? [])
  const all = cells.flat()
  expect(all.length).toBe(columns * rows)
  expect(new Set(all).size).toBe(all.length)
  expect(all.length).toBeGreaterThan(500)
  expect(cells.every((batch) => batch.length > 0 && batch.length < 20)).toBe(
    true,
  )
})

test.each([
  [1440, 900],
  [390, 844],
  [844, 390],
])('clears tiles from nearest to farthest in a %i × %i viewport', (width, height) => {
  const { columns, rows, batches } = mosaicTilePaths(
    width,
    height,
    width / 2,
    height / 2,
  )
  let previousDistance = 0

  for (const batch of batches) {
    for (const [, column, row] of batch.matchAll(/M(\d+) (\d+)h1v1h-1z/g)) {
      const x = ((Number(column) + 0.5) * width) / columns
      const y = ((Number(row) + 0.5) * height) / rows
      const distance = Math.hypot(x - width / 2, y - height / 2)

      expect(distance).toBeGreaterThanOrEqual(previousDistance)
      previousDistance = distance
    }
  }
})
