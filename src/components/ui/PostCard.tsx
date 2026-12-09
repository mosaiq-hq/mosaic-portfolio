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
  showAuthor?: boolean
}

const copy = {
  en: { read: 'Read article' },
  fa: { read: 'خواندن مقاله' },
}

export function PostCard({ post, color, showAuthor = true }: PostCardProps) {
  const { language } = useLanguage()
  const text = copy[language]
  const title = post.title[language]
  const { slug, cover } = post
  const author = showAuthor && getMember(post.authorSlug)

  return (
    <Card color={color} className={styles.card}>
      {cover && (
        <img
          className={styles.cover}
          src={cover.src}
          srcSet={pictureSources(cover)}
          sizes={cover.height > cover.width ? '(max-width: 48rem) 45vw, 14rem' : 'auto, 50vw'}
          width={cover.width}
          height={cover.height}
          alt={cover.alt[language]}
          loading="lazy"
          fetchPriority="low"
        />
      )}
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.metadata}>
          {author && <><bdi>{author.name[language]}</bdi><span aria-hidden="true">·</span></>}
          <time dateTime={post.publishedAt}><bdi>{formatDate(post.publishedAt, language)}</bdi></time>
        </p>
        <p className={styles.summary}>{post.summary[language]}</p>
        <TagList items={post.tags} compact />
        <Link
          to="/blog/$slug"
          params={{ slug }}
          className={styles.readLink}
          data-link-motion
          aria-label={`${text.read} · ${title}`}
        >
          {text.read}
          <span className={styles.arrow} aria-hidden="true">→</span>
        </Link>
      </div>
    </Card>
  )
}
