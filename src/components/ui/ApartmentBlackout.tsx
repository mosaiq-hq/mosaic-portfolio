import { useId } from 'react'
import type { CSSProperties } from 'react'
import type { introArtwork } from '../../data/introArtwork'
import styles from './PortfolioIntro.module.css'

export function ApartmentBlackout({
  src,
  artwork,
}: {
  src: string
  artwork: (typeof introArtwork)[keyof typeof introArtwork]
}) {
  const maskId = useId()
  const { width, height, lights } = artwork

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
          {lights.map(([x, y, width, height], index) => (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={width}
              height={height}
              fill="white"
              className={styles.blackoutWindow}
              style={{ '--i': index } as CSSProperties}
            />
          ))}
        </mask>
      </defs>
      <image
        href={src}
        width={width}
        height={height}
        mask={`url(#${maskId})`}
      />
    </svg>
  )
}
