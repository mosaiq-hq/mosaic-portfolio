import { expect, test } from 'vitest'
import { mosaicTilePaths } from './mosaicTiles'

test('clears every tile crossing a projected edge before moving the video', () => {
  const bounds = { x: 41, y: 29, width: 220, height: 190 }
  const width = 300
  const height = 250
  const { columns, rows, edges, batches } = mosaicTilePaths(width, height, width / 2, height / 2, bounds)
  const exterior = new Set(edges.join('').match(/M\d+ \d+h1v1h-1z/g))
  const interior = new Set(batches.join('').match(/M\d+ \d+h1v1h-1z/g))
  let softened = 0
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const tile = `M${column} ${row}h1v1h-1z`
      const inside = column * width / columns >= 41 && (column + 1) * width / columns <= 261 &&
        row * height / rows >= 29 && (row + 1) * height / rows <= 219
      expect(exterior.has(tile)).toBe(!interior.has(tile))
      if (!inside) expect(exterior.has(tile)).toBe(true)
      if (inside && exterior.has(tile)) softened++
    }
  }
  expect(softened).toBeGreaterThan(0)
  expect(interior.size).toBeGreaterThan(0)
  expect(edges).toHaveLength(12)
})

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
])('starts centrally and advances outward in irregular clusters in a %i × %i viewport', (width, height) => {
  const { columns, rows, batches } = mosaicTilePaths(width, height, width / 2, height / 2)
  const distances = batches.map((path) =>
    [...path.matchAll(/M(\d+) (\d+)h1v1h-1z/g)].map(([, column, row]) =>
      Math.hypot((Number(column) + 0.5) * width / columns - width / 2,
        (Number(row) + 0.5) * height / rows - height / 2),
    ),
  )
  const first = distances[0]
  const last = distances[distances.length - 1]
  expect(Math.max(...first)).toBeLessThan(Math.min(...last))
  const ordered = distances.flat()
  expect(ordered.some((distance, index) => index > 0 && distance < ordered[index - 1])).toBe(true)
})
