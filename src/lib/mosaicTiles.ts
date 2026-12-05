// Each path describes one batch of squares. The two workrooms clear first,
// with nearby tiles breaking away together in small, irregular clusters.
const approximateTileCount = 520

export function mosaicTilePaths(
  width: number,
  height: number,
  roomX: readonly [number, number],
  roomY: number,
) {
  const side = Math.max(1, Math.sqrt((width * height) / approximateTileCount))
  const columns = Math.ceil(width / side)
  const rows = Math.ceil(height / side)
  const batches = Array.from({ length: 32 }, () => '')
  const tiles = []
  const [leftRoomX, rightRoomX] = roomX

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const x = ((column + 0.5) * width) / columns
      const y = ((row + 0.5) * height) / rows
      const distance = Math.hypot(
        Math.min(Math.abs(x - leftRoomX), Math.abs(x - rightRoomX)),
        y - roomY,
      )
      const cluster = Math.floor(column / 2) * 43 + Math.floor(row / 2) * 71
      const noise =
        ((cluster * 37) % 101) / 101 + ((column * 17 + row * 31) % 23) / 46
      const order = distance / side + noise * 12
      tiles.push({ column, row, order })
    }
  }

  tiles.sort((a, b) => a.order - b.order)
  tiles.forEach(({ column, row }, index) => {
    const batch = Math.floor((index * batches.length) / tiles.length)
    batches[batch] += `M${column} ${row}h1v1h-1z`
  })
  return { columns, rows, batches }
}
