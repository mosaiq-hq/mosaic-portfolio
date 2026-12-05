import { expect, test } from 'vitest'
import { mosaicTilePaths } from './mosaicTiles'

test.each([
  [1440, 900],
  [390, 844],
])('covers a %i × %i viewport once, in small batches', (width, height) => {
  const { columns, rows, batches } = mosaicTilePaths(
    width,
    height,
    [width / 3, (width * 2) / 3],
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
