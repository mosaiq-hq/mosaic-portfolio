import { createFileRoute, Link } from '@tanstack/react-router'
import { useRef, useState } from 'react'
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
  const baranPortrait = useRef<HTMLImageElement>(null)
  const alirezaPortrait = useRef<HTMLImageElement>(null)
  const portraitRefs: Partial<Record<string, typeof baranPortrait>> = {
    baran: baranPortrait,
    alireza: alirezaPortrait,
  }
  const [introStage, setIntroStage] = useState<'playing' | 'revealed'>()
  const text = copy[language]
  const homeMembers = language === 'fa' ? [...members].reverse() : members
  usePageTitle(text.pageTitle)

  return (
    <div className={styles.homeLayout} data-intro={introStage}>
      <div className={styles.heroFrame}>
        <section className={styles.hero} aria-labelledby="home-hero">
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
      </div>

      <div className={`${sharedStyles.page} ${styles.home}`}>
        <section aria-labelledby="home-team">
          <h2 id="home-team" className={styles.sectionTitle}>{text.team}</h2>
          <div className={`${styles.grid} ${styles.teamGrid}`}>
            {homeMembers.map((member) => (
              <MemberCard
                key={member.slug}
                className={styles.visualCard}
                member={member}
                portraitRef={portraitRefs[member.slug]}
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
      <PortfolioIntro portraits={[baranPortrait, alirezaPortrait]} onStageChange={setIntroStage} />
    </div>
  )
}
