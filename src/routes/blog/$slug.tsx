import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { Card } from '../../components/ui/Card'
import { TagList } from '../../components/ui/TagList'
import { useLanguage } from '../../context/language'
import { loadArticleText } from '../../lib/articleText'
import { formatDate } from '../../lib/formatDate'
import { readingMinutes } from '../../lib/readingTime'
import { getMember, publishedPosts } from '../../lib/relations'
import { usePageTitle } from '../../hooks/usePageTitle'
import sharedStyles from '../../styles/shared.module.css'
import styles from './PostDetailsPage.module.css'

const copy = {
  en: {
    back: 'Back to Blog', resume: 'View Résumé', tags: 'Article tags', related: 'Other posts',
    readingTime: (minutes: string) => `${minutes} min read`,
  },
  fa: {
    back: 'بازگشت به وبلاگ', resume: 'مشاهده رزومه', tags: 'برچسب‌های مقاله', related: 'نوشته‌های دیگر',
    readingTime: (minutes: string) => `حدود ${minutes} دقیقه`,
  },
}

export const Route = createFileRoute('/blog/$slug')({
  loader: async ({ params: { slug } }) => {
    const post = publishedPosts.find((entry) => entry.slug === slug)
    if (!post) throw notFound()

    const author = getMember(post.authorSlug)
    if (!author) throw new Error(`Unknown author: ${post.authorSlug}`)

    return {
      post,
      author,
      article: await loadArticleText(slug),
      otherPosts: publishedPosts.filter((entry) => entry.slug !== slug),
    }
  },
  component: PostDetailsPage,
})

function PostDetailsPage() {
  const { post, author, article, otherPosts } = Route.useLoaderData()
  const { language } = useLanguage()
  usePageTitle(post.title[language])
  const text = copy[language]
  const body = article[language]
  const paragraphs = body.split(/\n\s*\n/).filter((paragraph) => paragraph.trim())
  const minutes = readingMinutes(body).toLocaleString(language)

  return (
    <div className={`${sharedStyles.page} ${styles.page}`}>
      <Link to="/blog" className={styles.back} data-link-motion><span className={styles.arrow} aria-hidden="true">←</span>{text.back}</Link>

      <article className={styles.article}>
        <Card color={post.featured ? 'darkGreen' : 'midnight'} className={styles.hero}>
          <div className={styles.intro}>
            <h1>{post.title[language]}</h1>
            <p className={styles.summary}>{post.summary[language]}</p>
            <p className={styles.date}>
              <time dateTime={post.publishedAt}><bdi>{formatDate(post.publishedAt, language)}</bdi></time>
              {' · '}
              <bdi>{text.readingTime(minutes)}</bdi>
            </p>
            <TagList items={post.tags} label={text.tags} compact />
          </div>
          {post.cover && <img className={styles.cover} src={post.cover.src} width={post.cover.width} height={post.cover.height} alt={post.cover.alt[language]} />}
        </Card>

        <div className={styles.readingColumn}>
          <div className={styles.author}>
            {author.portrait && (
              <img src={author.portrait.src} width={author.portrait.width} height={author.portrait.height} alt={author.portrait.alt[language]} />
            )}
            <div>
              <p className={styles.authorName}><bdi>{author.name[language]}</bdi></p>
              <p>{author.role[language]}</p>
            </div>
            <Link data-link-motion to="/team/$slug" params={{ slug: author.slug }} aria-label={`${text.resume} · ${author.name[language]}`}>
              {text.resume}
            </Link>
          </div>
          <div className={styles.prose}>
            {paragraphs.map((paragraph, index) => {
              if (paragraph.startsWith('## ')) {
                return <h2 className={styles.sectionHeading} key={index}>{paragraph.slice(3)}</h2>
              }

              return paragraph.startsWith('> ') ? (
                <blockquote className={styles.excerpt} key={index}>
                  {paragraph.slice(2).split(/\n> /).map((line, lineIndex) => (
                    <p key={lineIndex}>{line}</p>
                  ))}
                </blockquote>
              ) : (
                <p key={index}>
                  {paragraph.split(/\*\*([^*\n]+)\*\*/).map((part, partIndex) => (
                    partIndex % 2 === 0 ? part : <strong key={partIndex}>{part}</strong>
                  ))}
                </p>
              )
            })}
          </div>
        </div>

        {otherPosts.length > 0 && (
          <section aria-labelledby="other-posts" className={styles.sidebar}>
            <h2 id="other-posts">{text.related}</h2>
            <ul className={styles.related} role="list">
              {otherPosts.map((entry) => (
                <li key={entry.slug}>
                  <Link data-link-motion to="/blog/$slug" params={{ slug: entry.slug }}>
                    {entry.title[language]}
                    <span className={styles.arrow} aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  )
}
