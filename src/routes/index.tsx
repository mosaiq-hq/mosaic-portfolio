import { createFileRoute, Link } from '@tanstack/react-router'
import { useRef } from 'react'
import darkHeroImage from '../assets/illustrations/hero-panorama-dark.webp'
import heroImage from '../assets/illustrations/hero-panorama.webp'
import { PortfolioIntro } from '../components/ui/PortfolioIntro'
import { PostCard } from '../components/ui/PostCard'
import { Card } from '../components/ui/Card'
import { MemberCard } from '../components/ui/MemberCard'
import { MemberContacts } from '../components/ui/MemberContacts'
import { ProjectCard } from '../components/ui/ProjectCard'
import { useLanguage } from '../context/language'
import { useTheme } from '../context/theme'
import { members } from '../data/members'
import { projects } from '../data/projects'
import { usePageTitle } from '../hooks/usePageTitle'
import { publishedPosts } from '../lib/relations'
import sharedStyles from '../styles/shared.module.css'
import styles from './HomePage.module.css'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const copy = {
  en: {
    pageTitle: 'Frontend Portfolio',
    title: 'Different pieces.',
    titleEnd: 'One vision.',
    introduction: 'We’re MOSAIC, a two-person team building projects together.',
    exploreProjects: 'Explore Projects',
    meetTeam: 'Meet the Team',
    team: 'Team and About',
    about: 'About MOSAIC',
    aboutText: 'MOSAIC is our shared frontend portfolio, bringing together individual projects, collaborative work, and our experiences as developers.',
    projects: 'Selected Projects',
    allProjects: 'View All Projects',
    journal: 'Our Journal',
    journalText: 'Thoughts, stories, and lessons from our development journey.',
    visitJournal: 'Visit the Blog',
    contact: 'Contact',
    contactText: 'Great things start with a conversation.',
  },
  fa: {
    pageTitle: 'نمونه‌کار فرانت‌اند',
    title: 'قطعه‌های متفاوت،',
    titleEnd: 'یک چشم‌انداز مشترک.',
    introduction: 'ما موزاییک هستیم، تیمی دونفره که با هم پروژه می‌سازیم.',
    exploreProjects: 'دیدن پروژه‌ها',
    meetTeam: 'آشنایی با تیم',
    team: 'تیم و دربارهٔ ما',
    about: 'دربارهٔ موزاییک',
    aboutText: 'موزاییک پورتفولیوی مشترک ماست؛ فضایی برای نمایش پروژه‌های فردی، کارهای تیمی و تجربه‌های ما در مسیر توسعه نرم‌افزار.',
    projects: 'پروژه‌های منتخب',
    allProjects: 'دیدن همهٔ پروژه‌ها',
    journal: 'نوشته‌های ما',
    journalText: 'ایده‌ها، تجربه‌ها و آموخته‌های ما در مسیر توسعه نرم‌افزار.',
    visitJournal: 'رفتن به وبلاگ',
    contact: 'ارتباط با ما',
    contactText: 'کارهای بزرگ با یک گفت‌وگو آغاز می‌شوند.',
  },
}

const selectedProjects = projects.filter((project) => project.featured)
const [journalPost] = publishedPosts

function HomePage() {
  const { language } = useLanguage()
  const { theme } = useTheme()
  const heroSection = useRef<HTMLElement>(null)
  const sections = useRef<HTMLDivElement>(null)
  const teamGrid = useRef<HTMLDivElement>(null)
  const text = copy[language]
  const homeMembers = language === 'fa' ? [...members].reverse() : members
  usePageTitle(text.pageTitle)

  function revealHero(teamTop: number, cardLefts: number[]) {
    const hero = heroSection.current
    const content = sections.current
    if (!hero || !content || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Closing the dialog restores the final layout. Slide the team from its
    // previous position while the same motion uncovers the hero above it.
    if (!teamGrid.current) return
    const grid = teamGrid.current
    const distance = grid.getBoundingClientRect().top - teamTop
    const timing = { duration: 360, easing: 'cubic-bezier(.22,.8,.25,1)' }
    content.animate([
      { transform: `translateY(-${distance}px)` },
      { transform: 'translateY(0)' },
    ], timing)

    Array.from(grid.children).slice(0, homeMembers.length).forEach((card, index) => {
      const offset = cardLefts[index] - card.getBoundingClientRect().left
      if (offset) card.animate([
        { transform: `translateX(${offset}px)` },
        { transform: 'translateX(0)' },
      ], timing)
    })

    // Let the team start making space before the hero comes into view.
    const entrance = { duration: 220, delay: 140, easing: 'ease-in-out', fill: 'backwards' } as const
    hero.animate([
      { opacity: 0, transform: 'translateY(-8px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ], entrance)

    const aboutOffset = window.matchMedia('(width > 56rem)').matches
      ? `translateX(${language === 'fa' ? -24 : 24}px)`
      : 'translateY(-8px)'
    grid.querySelector(`.${styles.about}`)?.animate([
      { opacity: 0, transform: aboutOffset },
      { opacity: 1, transform: 'none' },
    ], entrance)
  }

  return (
    <div className={styles.homeLayout}>
      <section ref={heroSection} className={styles.hero} aria-labelledby="home-hero">
        <div className={`${sharedStyles.page} ${styles.heroContent}`}>
          <h1 id="home-hero">
            {text.title}{' '}
            <span>{text.titleEnd}</span>
          </h1>
          <p>{text.introduction}</p>
          <div className={`${sharedStyles.buttonGroup} ${styles.actions}`}>
            <Link to="/projects" className={styles.primaryLink}>{text.exploreProjects}</Link>
            <Link to="/team" className={styles.secondaryLink}>{text.meetTeam}</Link>
          </div>
        </div>
        <img
          className={styles.heroImage}
          src={theme === 'dark' ? darkHeroImage : heroImage}
          alt=""
          width="2172"
          height="652"
        />
      </section>

      <div ref={sections} className={`${sharedStyles.page} ${styles.home}`}>
        <section aria-labelledby="home-team">
          <h2 id="home-team" className={styles.sectionTitle}>{text.team}</h2>
          <div ref={teamGrid} className={`${styles.grid} ${styles.teamGrid}`}>
            {homeMembers.map((member) => (
              <MemberCard
                key={member.slug}
                className={styles.visualCard}
                member={member}
                compact
              />
            ))}
            <Card color="midnight" className={`${styles.feature} ${styles.about}`}>
              <h3>{text.about}</h3>
              <p>{text.aboutText}</p>
              <Link to="/team">{text.meetTeam}</Link>
            </Card>
          </div>
        </section>

        <section aria-labelledby="home-projects">
          <div className={styles.sectionHeader}>
            <h2 id="home-projects" className={styles.sectionTitle}>{text.projects}</h2>
            <Link to="/projects" search={{}}>{text.allProjects}</Link>
          </div>
          <div className={`${styles.grid} ${styles.projectGrid}`}>
            {selectedProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} compact />
            ))}
          </div>
        </section>

        <div className={`${styles.grid} ${styles.closingGrid}`}>
          <Card color="darkGreen" className={styles.feature}>
            <h2>{text.journal}</h2>
            <p>{text.journalText}</p>
            <Link to="/blog">{text.visitJournal}</Link>
            {journalPost && (
              <div className={styles.articlePreview}>
                <PostCard post={journalPost} />
              </div>
            )}
          </Card>
          <Card color="midnight" className={`${styles.feature} ${styles.contact}`}>
            <h2>{text.contact}</h2>
            <p>{text.contactText}</p>
            <MemberContacts />
          </Card>
        </div>
      </div>
      <PortfolioIntro teamGrid={teamGrid} onReveal={revealHero} />
    </div>
  )
}
