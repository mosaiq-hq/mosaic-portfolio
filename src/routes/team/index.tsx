import { createFileRoute, Link } from '@tanstack/react-router'
import { Card } from '../../components/ui/Card'
import { MemberCard } from '../../components/ui/MemberCard'
import { useLanguage } from '../../context/language'
import { members } from '../../data/members'
import { mosaicProjectSlug } from '../../data/projects'
import { usePageTitle } from '../../hooks/usePageTitle'
import { filterMembers } from '../../lib/memberFilters'
import sharedStyles from '../../styles/shared.module.css'
import styles from './TeamPage.module.css'

const copy = {
  en: {
    pageTitle: 'Team',
    eyebrow: 'THE PEOPLE BEHIND MOSAIC',
    heading: 'Meet the makers.',
    description: 'Two perspectives. Different strengths. One shared vision.',
    onlyAvailable: 'Only available members',
    noAvailableMembers: 'No members are currently available.',
    philosophy: 'Different pieces. One vision.',
    philosophyDescription: 'A shared passion for building, learning, and creating meaningful digital experiences.',
    projectLink: 'Explore MOSAIC',
  },
  fa: {
    pageTitle: 'اعضای تیم',
    eyebrow: 'اعضای موزاییک',
    heading: 'با سازندگان موزاییک آشنا شوید.',
    description: 'دو نگاه متفاوت، توانایی‌های متفاوت، یک هدف مشترک.',
    onlyAvailable: 'فقط اعضای آماده همکاری',
    noAvailableMembers: 'در حال حاضر عضوی آمادهٔ همکاری نیست.',
    philosophy: 'قطعات متفاوت، یک چشم‌انداز.',
    philosophyDescription: 'علاقه‌ای مشترک به ساختن، یادگیری و خلق تجربه‌های دیجیتال معنادار.',
    projectLink: 'مشاهده پروژه موزاییک',
  },
}

export const Route = createFileRoute('/team/')({
  validateSearch: (search: Record<string, unknown>): { available?: boolean } => ({
    available: search.available === true ? true : undefined,
  }),
  component: TeamPage,
})

function TeamPage() {
  const { language } = useLanguage()
  const { available } = Route.useSearch()
  const navigate = Route.useNavigate()
  const visibleMembers = filterMembers(members, available === true)
  const text = copy[language]
  usePageTitle(text.pageTitle)

  return (
    <div className={`${sharedStyles.page} ${styles.page}`}>
      <div className={styles.intro}>
        <p className={`${sharedStyles.eyebrow} ${styles.eyebrow}`}>{text.eyebrow}</p>
        <h1>{text.heading}</h1>
        <p>{text.description}</p>
      </div>

      <div className={styles.memberList}>
        <label className={styles.availabilityFilter}>
          <input
            type="checkbox"
            checked={available === true}
            onChange={(event) => {
              const checked = event.currentTarget.checked
              void navigate({
                search: (previous) => ({ ...previous, available: checked ? true : undefined }),
                resetScroll: false,
              })
            }}
          />
          {text.onlyAvailable}
        </label>

        {visibleMembers.length ? (
          <div className={styles.members}>
            {visibleMembers.map((member) => (
              <MemberCard key={member.slug} member={member} headingLevel={2} />
            ))}
          </div>
        ) : (
          <Card><p role="status">{text.noAvailableMembers}</p></Card>
        )}
      </div>

      <Card color="orange" className={`${sharedStyles.buttonGroup} ${styles.philosophy}`}>
        <div>
          <h2>{text.philosophy}</h2>
          <p>{text.philosophyDescription}</p>
        </div>
        <Link to="/projects/$slug" params={{ slug: mosaicProjectSlug }}>
          {text.projectLink}
        </Link>
      </Card>
    </div>
  )
}
