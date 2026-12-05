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

test('clears batches outward from the workrooms', () => {
  const width = 1440
  const height = 900
  const { columns, rows, batches } = mosaicTilePaths(
    width,
    height,
    [480, 960],
    450,
  )
  const averageDistance = (batch: string) => {
    const distances = [...batch.matchAll(/M(\d+) (\d+)/g)].map(
      ([, column, row]) => {
        const x = ((Number(column) + 0.5) * width) / columns
        const y = ((Number(row) + 0.5) * height) / rows
        return Math.hypot(
          Math.min(Math.abs(x - 480), Math.abs(x - 960)),
          y - 450,
        )
      },
    )
    return (
      distances.reduce((sum, distance) => sum + distance, 0) / distances.length
    )
  }

  expect(averageDistance(batches[0])).toBeLessThan(150)
  expect(averageDistance(batches.at(-1)!)).toBeGreaterThan(400)
})
