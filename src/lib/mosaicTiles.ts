// Each path describes a batch of squares at a similar distance from the reveal origin.
const approximateTileCount = 520

export function mosaicTilePaths(
  width: number,
  height: number,
  originX: number,
  originY: number,
) {
  const side = Math.max(1, Math.sqrt((width * height) / approximateTileCount))
  const columns = Math.ceil(width / side)
  const rows = Math.ceil(height / side)
  const batches = Array.from({ length: 32 }, () => '')
  const tiles = []

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const x = ((column + 0.5) * width) / columns
      const y = ((row + 0.5) * height) / rows
      const distance = Math.hypot(x - originX, y - originY)
      tiles.push({ column, row, distance })
    }
  }

  tiles.sort((a, b) => a.distance - b.distance)
  tiles.forEach(({ column, row }, index) => {
    const batch = Math.floor((index * batches.length) / tiles.length)
    batches[batch] += `M${column} ${row}h1v1h-1z`
  })
  return { columns, rows, batches }
}
