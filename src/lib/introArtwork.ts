// Geometry of the courtyard artwork (courtyard-*.webp), in source pixels.
export const artwork = {
  width: 640,
  height: 520,
  /** Centers of the two workroom windows. */
  windowCenterX: [265, 375],
  windowCenterY: 186,
  /** How far the artwork is lifted so the windows sit at the camera center. */
  lift: 180,
} as const
