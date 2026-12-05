// Each path describes a batch of squares at a similar distance from the reveal origin.
const approximateTileCount = 520

export function mosaicTilePaths(
  width: number,
  height: number,
  originX: number,
  originY: number,
  finalFrame?: { x: number; y: number; width: number; height: number },
) {
  const side = Math.max(1, Math.sqrt((width * height) / approximateTileCount))
  const columns = Math.ceil(width / side)
  const rows = Math.ceil(height / side)
  const tileWidth = width / columns
  const tileHeight = height / rows
  const batches = Array.from({ length: 32 }, () => '')
  const tiles: { path: string; distance: number }[] = []
  const edgeTiles: typeof tiles = []

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const x = ((column + 0.5) * width) / columns
      const y = ((row + 0.5) * height) / rows
      const path = `M${column} ${row}h1v1h-1z`
      const frame = finalFrame
      // Vary the safe-side edge by up to two tiles so the cleared area
      // follows the mosaic instead of outlining the video rectangle.
      const insetX = ((row * 7 + Math.floor(row / 3)) % 3) * tileWidth
      const insetY = ((column * 7 + Math.floor(column / 3)) % 3) * tileHeight
      const crossesEdge = frame && (
        (frame.x > 0 && column * tileWidth < frame.x + insetX) ||
        (frame.x + frame.width < width && (column + 1) * tileWidth > frame.x + frame.width - insetX) ||
        (frame.y > 0 && row * tileHeight < frame.y + insetY) ||
        (frame.y + frame.height < height && (row + 1) * tileHeight > frame.y + frame.height - insetY)
      )
      // Nearby cells share a rank offset, with a smaller variation within each cluster.
      const cluster = Math.floor(column / 2) * 43 + Math.floor(row / 2) * 71
      const variation = ((cluster * 37) % 101) / 101 + ((column * 17 + row * 31) % 23) / 46
      const distance = Math.hypot(x - originX, y - originY) / side + variation * 4
      const destination = crossesEdge ? edgeTiles : tiles
      destination.push({ path, distance })
    }
  }

  tiles.sort((a, b) => a.distance - b.distance)
  tiles.forEach(({ path }, index) => {
    const batch = Math.floor((index * batches.length) / tiles.length)
    batches[batch] += path
  })
  const edges = Array.from({ length: Math.min(12, edgeTiles.length) }, () => '')
  edgeTiles.sort((a, b) => a.distance - b.distance).forEach(({ path }, index) => {
    edges[Math.floor(index * edges.length / edgeTiles.length)] += path
  })
  return { columns, rows, batches, edges }
}
