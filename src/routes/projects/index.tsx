import { createFileRoute } from '@tanstack/react-router'
import { useRef } from 'react'
import mosaicBlocks from '../../assets/decorations/projects-mosaic-blocks.webp'
import { Card } from '../../components/ui/Card'
import { ProjectCard } from '../../components/ui/ProjectCard'
import { useLanguage } from '../../context/language'
import {
  projectMembers,
  projectTags,
  validateProjectFilters,
} from '../../lib/projectFilters'
import { localeFromLanguage } from '../../lib/localeFromLanguage'
import { useProjectFilters } from '../../hooks/useProjectFilters'
import { usePageTitle } from '../../hooks/usePageTitle'
import sharedStyles from '../../styles/shared.module.css'
import styles from './ProjectsPage.module.css'

const copy = {
  en: {
    pageTitle: 'Projects',
    eyebrow: 'THE THINGS WE BUILD',
    heading: 'Our Projects.',
    description:
      "From individual ideas to collaborative experiences. Explore what we've built along the way.",
    search: 'Search projects',
    searchPlaceholder: 'Search projects...',
    member: 'Team member',
    allMembers: 'All members',
    tag: 'Tag',
    allTags: 'All tags',
    unavailable: 'Unavailable filter',
    clear: 'Clear filters',
    singular: 'project',
    plural: 'projects',
    noResults: 'No projects found',
    tryAgain: 'Try a different search or clear your filters.',
  },
  fa: {
    pageTitle: 'پروژه‌ها',
    eyebrow: 'آنچه می‌سازیم',
    heading: 'پروژه‌های ما',
    description:
      'از ایده‌های فردی تا تجربه‌های مشترک؛ با پروژه‌هایی که در این مسیر ساخته‌ایم آشنا شوید.',
    search: 'جست‌وجوی پروژه‌ها',
    searchPlaceholder: 'نام پروژه را جست‌وجو کنید...',
    member: 'عضو تیم',
    allMembers: 'همهٔ اعضا',
    tag: 'برچسب',
    allTags: 'همهٔ برچسب‌ها',
    unavailable: 'فیلتر نامعتبر',
    clear: 'پاک کردن فیلترها',
    singular: 'پروژه',
    plural: 'پروژه',
    noResults: 'پروژه‌ای پیدا نشد',
    tryAgain: 'عبارت دیگری جست‌وجو کنید یا فیلترها را پاک کنید.',
  },
}

export const Route = createFileRoute('/projects/')({
  validateSearch: validateProjectFilters,
  component: ProjectsPage,
})

function ProjectsPage() {
  const { language } = useLanguage()
  const { filters, results, onChange, onClear } = useProjectFilters()
  const { q, member, tag } = filters
  const returnFilters = { q, member, tag }
  const searchInput = useRef<HTMLInputElement>(null)
  const text = copy[language]
  usePageTitle(text.pageTitle, text.description)
  const count = results.length
  const resultCount = new Intl.NumberFormat(
    localeFromLanguage(language),
  ).format(count)

  function clearFromEmptyState() {
    searchInput.current?.focus()
    void onClear()
  }

  return (
    <div className={`${sharedStyles.page} ${styles.page}`}>
      <Card
        color="darkGreen"
        className={`${sharedStyles.illustratedBanner} ${styles.hero}`}
      >
        <div className={sharedStyles.bannerCopy}>
          <p className={sharedStyles.eyebrow}>{text.eyebrow}</p>
          <h1>{text.heading}</h1>
          <p>{text.description}</p>
        </div>
        <img
          className={`${sharedStyles.bannerArt} ${styles.art}`}
          src={mosaicBlocks}
          width="640"
          height="438"
          alt=""
        />
      </Card>

      <Card className={styles.filters}>
        <form
          role="search"
          aria-label={text.search}
          onSubmit={(event) => event.preventDefault()}
        >
          <label>
            {text.search}
            <input
              ref={searchInput}
              type="search"
              placeholder={text.searchPlaceholder}
              value={filters.q ?? ''}
              onChange={(event) =>
                void onChange({ q: event.currentTarget.value })
              }
            />
          </label>
          <label>
            {text.member}
            <select
              value={filters.member ?? ''}
              onChange={(event) =>
                void onChange({
                  member: event.currentTarget.value || undefined,
                })
              }
            >
              <option value="">{text.allMembers}</option>
              {filters.member &&
                !projectMembers.some(
                  (member) => member.slug === filters.member,
                ) && (
                  <option value={filters.member} disabled>
                    {text.unavailable}
                  </option>
                )}
              {projectMembers.map((member) => (
                <option key={member.slug} value={member.slug}>
                  {member.name[language]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {text.tag}
            <select
              value={filters.tag ?? ''}
              onChange={(event) =>
                void onChange({ tag: event.currentTarget.value || undefined })
              }
            >
              <option value="">{text.allTags}</option>
              {filters.tag && !projectTags.includes(filters.tag) && (
                <option value={filters.tag} disabled>
                  {text.unavailable}
                </option>
              )}
              {projectTags.map((tag) => (
                <option key={tag} value={tag} lang="en">
                  {tag}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className={`${sharedStyles.button} ${styles.clear}`}
            onClick={() => void onClear()}
          >
            {text.clear}
          </button>
        </form>
      </Card>

      <section className={styles.results}>
        <h2 className={styles.count} aria-live="polite">
          {resultCount} {count === 1 ? text.singular : text.plural}
        </h2>
        {count ? (
          <ul className={styles.grid} role="list">
            {results.map((project) => (
              <li key={project.slug}>
                <ProjectCard
                  project={project}
                  returnFilters={returnFilters}
                  showContributors
                />
              </li>
            ))}
          </ul>
        ) : (
          <Card className={styles.empty}>
            <h2>{text.noResults}</h2>
            <p>{text.tryAgain}</p>
            <button
              type="button"
              className={`${sharedStyles.button} ${styles.clear}`}
              onClick={clearFromEmptyState}
            >
              {text.clear}
            </button>
          </Card>
        )}
      </section>
    </div>
  )
}
