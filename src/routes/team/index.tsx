import { createFileRoute, Link } from '@tanstack/react-router'
import botanicalArt from '../../assets/decorations/cta-botanical-asset.webp'
import makersArt from '../../assets/decorations/meet-the-makers-asset.webp'
import { Card } from '../../components/ui/Card'
import { MemberCard } from '../../components/ui/MemberCard'
import { useLanguage } from '../../context/language'
import { members } from '../../data/members'
import { mosaicProjectSlug } from '../../data/projects'
import { usePageTitle } from '../../hooks/usePageTitle'
import { filterMembers, validateMemberFilters } from '../../lib/memberFilters'
import sharedStyles from '../../styles/shared.module.css'
import styles from './TeamPage.module.css'

const copy = {
  en: {
    pageTitle: 'Team',
    eyebrow: 'THE PEOPLE BEHIND MOSAIC',
    heading: 'Meet the makers.',
    description: 'Two perspectives. Different strengths. One shared vision.',
    filter: 'Filter team members',
    allMembers: 'All members',
    onlyAvailable: 'Only available members for work',
    noAvailableMembers: 'No members are currently available.',
    philosophy: 'Different pieces. One vision.',
    philosophyDescription:
      'A shared passion for building, learning, and creating meaningful digital experiences.',
    projectLink: 'Explore MOSAIC',
  },
  fa: {
    pageTitle: 'اعضای تیم',
    eyebrow: 'اعضای موزاییک',
    heading: 'با سازندگان موزاییک آشنا شوید.',
    description: 'دو نگاه متفاوت، توانایی‌های متفاوت، یک هدف مشترک.',
    filter: 'فیلتر اعضای تیم',
    allMembers: 'همهٔ اعضا',
    onlyAvailable: 'فقط اعضای آماده همکاری',
    noAvailableMembers: 'در حال حاضر عضوی آمادهٔ همکاری نیست.',
    philosophy: 'قطعات متفاوت، یک چشم‌انداز.',
    philosophyDescription:
      'علاقه‌ای مشترک به ساختن، یادگیری و خلق تجربه‌های دیجیتال معنادار.',
    projectLink: 'مشاهده پروژه موزاییک',
  },
}

export const Route = createFileRoute('/team/')({
  validateSearch: validateMemberFilters,
  component: TeamPage,
})

function TeamPage() {
  const { language } = useLanguage()
  const { available } = Route.useSearch()
  const navigate = Route.useNavigate()
  const onlyAvailable = Boolean(available)
  const visibleMembers = filterMembers(members, onlyAvailable)
  const text = copy[language]
  usePageTitle(text.pageTitle, text.description)

  function setAvailability(checked: boolean) {
    void navigate({
      search: (previous) => ({
        ...previous,
        available: checked ? true : undefined,
      }),
      resetScroll: false,
    })
  }

  return (
    <div className={`${sharedStyles.page} ${styles.page}`}>
      <Card
        color="midnight"
        className={`${sharedStyles.illustratedBanner} ${styles.intro}`}
      >
        <div className={sharedStyles.bannerCopy}>
          <p className={sharedStyles.eyebrow}>{text.eyebrow}</p>
          <h1>{text.heading}</h1>
          <p>{text.description}</p>
        </div>
        <img
          className={`${sharedStyles.bannerArt} ${styles.makers}`}
          src={makersArt}
          width="640"
          height="213"
          alt=""
        />
      </Card>

      <div className={styles.memberList}>
        <div className={styles.filterBar}>
          <fieldset
            aria-label={text.filter}
            className={styles.availabilityFilter}
          >
            <label>
              <input
                type="radio"
                name="availability"
                checked={!onlyAvailable}
                onChange={() => setAvailability(false)}
              />
              <span>{text.allMembers}</span>
            </label>
            <label>
              <input
                type="radio"
                name="availability"
                checked={onlyAvailable}
                onChange={() => setAvailability(true)}
              />
              <span>{text.onlyAvailable}</span>
            </label>
          </fieldset>
        </div>

        {visibleMembers.length ? (
          <div className={styles.members}>
            {visibleMembers.map((member) => (
              <MemberCard key={member.slug} member={member} headingLevel={2} />
            ))}
          </div>
        ) : (
          <Card>
            <p role="status">{text.noAvailableMembers}</p>
          </Card>
        )}
      </div>

      <Card color="orange" className={styles.philosophy}>
        <div>
          <h2>{text.philosophy}</h2>
          <p>{text.philosophyDescription}</p>
          <Link
            className={sharedStyles.button}
            to="/projects/$slug"
            params={{ slug: mosaicProjectSlug }}
          >
            {text.projectLink}
          </Link>
        </div>
        <img
          className={styles.botanical}
          src={botanicalArt}
          width="640"
          height="256"
          alt=""
          loading="lazy"
        />
      </Card>
    </div>
  )
}
