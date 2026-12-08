import { Link } from '@tanstack/react-router'
import { useLanguage } from '../../context/language'
import { formatDate } from '../../lib/formatDate'
import { getMember } from '../../lib/relations'
import type { CardColor, Post } from '../../data/types'
import { Card } from './Card'
import styles from './PostCard.module.css'
import { TagList } from './TagList'

interface PostCardProps {
  post: Post
  color?: CardColor
  showAuthor?: boolean
  compact?: boolean
}

export function PostCard({
  post,
  color,
  showAuthor = true,
  compact = false,
}: PostCardProps) {
  const { language } = useLanguage()
  const { slug, cover } = post
  const author = showAuthor && getMember(post.authorSlug)

  return (
    <Card
      color={color}
      className={compact ? `${styles.card} ${styles.compact}` : styles.card}
    >
      {cover && (
        <img
          className={styles.cover}
          src={cover.src}
          alt={cover.alt[language]}
          loading="lazy"
        />
      )}
      <div className={styles.body}>
        <h3 className={styles.title}>
          <Link to="/blog/$slug" params={{ slug }}>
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
