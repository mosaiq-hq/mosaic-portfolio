import { createFileRoute } from '@tanstack/react-router'
import journalArt from '../../assets/decorations/blog-journal-asset.webp'
import { PostCard } from '../../components/ui/PostCard'
import { Card } from '../../components/ui/Card'
import { useLanguage } from '../../context/language'
import { publishedPosts } from '../../lib/relations'
import { usePageTitle } from '../../hooks/usePageTitle'
import type { CardColor } from '../../data/types'
import sharedStyles from '../../styles/shared.module.css'
import styles from './BlogPage.module.css'

const colors: readonly CardColor[] = ['darkGreen', 'berry', 'pink', 'marigold', 'champagne', 'orange']

const copy = {
  en: {
    pageTitle: 'Blog',
    eyebrow: 'THE MOSAIC JOURNAL',
    heading: 'Ideas, Lessons & Stories.',
    description: 'Thoughts, technical decisions, and lessons from our development journey.',
    published: 'Published articles',
  },
  fa: {
    pageTitle: 'وبلاگ',
    eyebrow: 'مجله موزاییک',
    heading: 'ایده‌ها، آموخته‌ها و داستان‌ها',
    description: 'مجموعه‌ای از ایده‌ها، تصمیم‌های فنی و آموخته‌های ما در مسیر توسعه نرم‌افزار.',
    published: 'مقاله‌های منتشرشده',
  },
}

export const Route = createFileRoute('/blog/')({
  component: BlogPage,
})

function BlogPage() {
  const { language } = useLanguage()
  const text = copy[language]
  usePageTitle(text.pageTitle, text.description)

  return (
    <div className={`${sharedStyles.page} ${styles.page}`}>
      <Card color="midnight" className={`${sharedStyles.illustratedBanner} ${styles.hero}`}>
        <div className={sharedStyles.bannerCopy}>
          <p className={sharedStyles.eyebrow}>{text.eyebrow}</p>
          <h1>{text.heading}</h1>
          <p>{text.description}</p>
        </div>
        <img className={sharedStyles.bannerArt} src={journalArt} width="640" height="602" alt="" />
      </Card>

      <section aria-labelledby="published-articles">
        <h2 id="published-articles" className={styles.publishedTitle}>{text.published}</h2>
        <ul className={styles.grid} role="list">
          {publishedPosts.map((post, index) => (
            <li key={post.slug}>
              <PostCard post={post} color={colors[index % colors.length]} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
