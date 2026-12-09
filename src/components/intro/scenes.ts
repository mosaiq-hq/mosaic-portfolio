import lightWebm from '../../assets/windows/apartment-light.webm'
import lightMp4 from '../../assets/windows/apartment-light.mp4'
import lightMobileWebm from '../../assets/windows/apartment-light-mobile.webm'
import lightMobileMp4 from '../../assets/windows/apartment-light-mobile.mp4'
import darkWebm from '../../assets/windows/apartment-dark.webm'
import darkMp4 from '../../assets/windows/apartment-dark.mp4'
import darkMobileWebm from '../../assets/windows/apartment-dark-mobile.webm'
import darkMobileMp4 from '../../assets/windows/apartment-dark-mobile.mp4'
import lightPoster from '../../assets/windows/apartment-light-poster.webp'
import darkPoster from '../../assets/windows/apartment-dark-poster.webp'

export const scenes = {
  light: {
    video: [lightWebm, lightMp4],
    mobileVideo: [lightMobileWebm, lightMobileMp4],
    poster: lightPoster,
    width: 1543,
    height: 1019,
    rooms: [
      [605, 466, 148, 118],
      [788, 466, 151, 118],
    ],
  },
  dark: {
    video: [darkWebm, darkMp4],
    mobileVideo: [darkMobileWebm, darkMobileMp4],
    poster: darkPoster,
    width: 1531,
    height: 1027,
    rooms: [
      [605, 393, 140, 123],
      [778, 393, 137, 123],
    ],
  },
} as const
