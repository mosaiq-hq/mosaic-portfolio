import { useId } from 'react'
import { artwork, lightSwitchTime } from '../../lib/introArtwork'
import styles from './PortfolioIntro.module.css'

export function ApartmentBlackout({ src }: { src: string }) {
  const clipId = useId()
  const { width, height, neighborWindows } = artwork

  return (
    <svg className={styles.blackout} viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <clipPath id={clipId}>
          {neighborWindows.map(([left, top, right, bottom], index) => (
            <rect
              key={left}
              x={left}
              y={top}
              width={right - left}
              height={bottom - top}
              className={styles.blackoutWindow}
              style={{ animationDelay: `${lightSwitchTime(index)}ms` }}
            />
          ))}
        </clipPath>
      </defs>
      <image
        href={src}
        width={width}
        height={height}
        clipPath={`url(#${clipId})`}
      />
    </svg>
  )
}
