// Geometry of the apartment intro artwork, in source pixels.
export const artwork = {
  width: 1391,
  height: 1131,
  /** Centers of the two workroom windows. */
  windowCenterX: [610, 782],
  windowCenterY: 431,
  // The detailed rooms share a higher-resolution image with a transparent gap.
  rooms: { left: 539, top: 360, width: 314, height: 142 },
  foundationY: 777,
  clearingY: 0.58,
  // Left, top, right, bottom of each neighbor's blackout patch, in order.
  neighborWindows: [
    [526, 655, 627, 743],
    [765, 556, 868, 640],
    [887, 349, 987, 452],
    [525, 237, 628, 330],
    [407, 349, 506, 450],
    [647, 133, 745, 222],
  ],
} as const

// The camera starts one beat after the final neighbor switches off.
export function lightSwitchTime(index: number) {
  return 500 + index * 300
}
