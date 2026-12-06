import { useId } from 'react'
import type { CSSProperties } from 'react'
import type { introScenes } from '../../data/introArtwork'
import styles from './PortfolioIntro.module.css'

export function ApartmentBlackout({
  artwork,
  onLoad,
  onError,
}: {
  artwork: (typeof introScenes)[keyof typeof introScenes]
  onLoad: () => void
  onError: () => void
}) {
  const maskId = useId()
  const { width, height, lights, blackout } = artwork

  return (
    <svg
      className={styles.blackout}
      style={{ '--light-count': lights.length } as CSSProperties}
      viewBox={`0 0 ${width} ${height}`}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" mask-type="alpha">
          <rect
            width={width}
            height={height}
            fill="white"
            className={styles.blackoutAmbient}
          />
          {lights.map(([x, y, w, h], index) => (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={w}
              height={h}
              fill="white"
              className={styles.blackoutWindow}
              style={{ '--i': index } as CSSProperties}
            />
          ))}
        </mask>
      </defs>
      <image
        href={blackout}
        onLoad={onLoad}
        onError={onError}
        width={width}
        height={height}
        mask={`url(#${maskId})`}
      />
    </svg>
  )
}
