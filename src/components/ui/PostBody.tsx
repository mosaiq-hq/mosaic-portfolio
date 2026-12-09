import type { ArticleImage } from '../../data/types'
import { parseArticleBody } from '../../lib/parseArticleBody'
import styles from './PostBody.module.css'

type PostBodyProps = {
  body: string
  images?: Readonly<Record<string, ArticleImage>>
  className?: string
  headingClassName?: string
  excerptClassName?: string
}

export function PostBody({
  body,
  images,
  className,
  headingClassName,
  excerptClassName,
}: PostBodyProps) {
  return (
    <div className={className}>
      {parseArticleBody(body).map((block, index) => {
        switch (block.kind) {
          case 'heading':
            return (
              <h2 className={headingClassName} key={index}>
                {block.text}
              </h2>
            )
          case 'quote':
            return (
              <blockquote className={excerptClassName} key={index}>
                {block.lines.map((line, lineIndex) => (
                  <p key={lineIndex}>{line}</p>
                ))}
              </blockquote>
            )
          case 'figure': {
            const image = images?.[block.key]
            if (!image) return null

            const { compact, ...imageProps } = image
            return (
              <figure
                className={
                  compact ? `${styles.figure} ${styles.compact}` : styles.figure
                }
                key={index}
              >
                <img {...imageProps} alt={block.alt} loading="lazy" />
                {block.caption && <figcaption>{block.caption}</figcaption>}
              </figure>
            )
          }
          case 'paragraph':
            return (
              <p key={index}>
                {block.parts.map(({ text, bold }, partIndex) =>
                  bold ? <strong key={partIndex}>{text}</strong> : text,
                )}
              </p>
            )
        }
      })}
    </div>
  )
}
