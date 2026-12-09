import { Link } from '@tanstack/react-router'
import { useLanguage } from '../../context/language'
import { pictureSources } from '../../lib/pictureSources'
import { formatDate } from '../../lib/formatDate'
import { getMember } from '../../lib/relations'
import type { CardColor, Post } from '../../data/types'
import { Card } from './Card'
import styles from './PostCard.module.css'
import { TagList } from './TagList'

interface PostCardProps {
  post: Post
  color?: CardColor
  compact?: boolean
}

export function PostCard({ post, color, compact = false }: PostCardProps) {
  const { language } = useLanguage()
  const { slug, cover } = post
  const author = getMember(post.authorSlug)

  return (
    <Card
      color={color}
      className={compact ? `${styles.card} ${styles.compact}` : styles.card}
    >
      {cover && (
        <img
          className={styles.cover}
          src={cover.src}
          srcSet={pictureSources(cover)}
          sizes={
            compact
              ? '5rem'
              : cover.height > cover.width
                ? '(max-width: 48rem) 45vw, 14rem'
                : 'auto, 50vw'
          }
          width={cover.width}
          height={cover.height}
          alt={cover.alt[language]}
          loading="lazy"
          fetchPriority="low"
        />
      )}
      <div className={styles.body}>
        <h3 className={styles.title}>
          <Link to="/blog/$slug" params={{ slug }} data-link-motion>
            {post.title[language]}
          </Link>
        </h3>
        <p className={styles.metadata}>
          {author && (
            <>
              <bdi>{author.name[language]}</bdi>
              <span aria-hidden="true">·</span>
            </>
          )}
          <time dateTime={post.publishedAt}>
            <bdi>{formatDate(post.publishedAt, language)}</bdi>
          </time>
        </p>
        <p className={styles.summary}>{post.summary[language]}</p>
        {!compact && <TagList items={post.tags} compact />}
      </div>
    </Card>
  )
}
