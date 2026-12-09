import type { Picture } from '../data/types'

export function pictureSources({ src, width, small }: Picture) {
  return small ? `${small.src} ${small.width}w, ${src} ${width}w` : undefined
}
