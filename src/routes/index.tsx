import { createFileRoute, Link } from '@tanstack/react-router'
import { useLayoutEffect, useRef } from 'react'
import contactLeaves from '../assets/decorations/contact-leaves.webp'
import contactLeavesSmall from '../assets/decorations/contact-leaves-144.webp?no-inline'
import contactSunburst from '../assets/decorations/contact-sunburst.webp'
import aboutBottom from '../assets/decorations/about-mosaic-bottom.webp'
import aboutBottomSmall from '../assets/decorations/about-mosaic-bottom-400.webp'
import aboutTop from '../assets/decorations/about-mosaic-top.webp'
import aboutTopSmall from '../assets/decorations/about-mosaic-top-400.webp'
import darkHeroImage from '../assets/illustrations/hero-panorama-dark.webp'
import darkMobileHeroImage from '../assets/illustrations/hero-panorama-dark-mobile.webp'
import heroImage from '../assets/illustrations/hero-panorama.webp'
import mobileHeroImage from '../assets/illustrations/hero-panorama-mobile.webp'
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
    aboutText:
      'MOSAIC is our shared frontend portfolio, bringing together individual projects, collaborative work, and our experiences as developers.',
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
    aboutText:
      'موزاییک پورتفولیوی مشترک ماست؛ فضایی برای نمایش پروژه‌های فردی، کارهای تیمی و تجربه‌های ما در مسیر توسعه نرم‌افزار.',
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
const journalPosts = publishedPosts
  .filter((post) => post.featuredOnHome)
  .slice(0, 2)

function HomePage() {
  const { language } = useLanguage()
  const { theme } = useTheme()
  const text = copy[language]
  // RTL mirrors the grid. Reverse the members to match the intro’s fixed left-to-right portraits.
  const homeMembers = language === 'fa' ? [...members].reverse() : members
  const heroFrame = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const hero = heroFrame.current
    if (
      !hero ||
      window.matchMedia('(width <= 896px), (prefers-reduced-motion: reduce)')
        .matches
    )
      return

    const syncHeroHeight = () => {
      hero.parentElement?.style.setProperty(
        '--hero-height',
        `${hero.offsetHeight}px`,
      )
    }
    syncHeroHeight()
    const observer = new ResizeObserver(syncHeroHeight)
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])
  usePageTitle(text.pageTitle, text.introduction)

  return (
    <div className={styles.homeLayout}>
      <div ref={heroFrame} className={styles.heroFrame}>
        <section className={styles.hero} aria-labelledby="home-hero">
          <div className={`${sharedStyles.page} ${styles.heroContent}`}>
            <h1 id="home-hero">
              {text.title} <span>{text.titleEnd}</span>
            </h1>
            <p>{text.introduction}</p>
            <div className={`${sharedStyles.buttonGroup} ${styles.actions}`}>
              <Link to="/projects" className={styles.primaryLink}>
                {text.exploreProjects}
              </Link>
              <Link to="/team" className={styles.secondaryLink}>
                {text.meetTeam}
              </Link>
            </div>
          </div>
          <picture>
            <source
              media="(max-width: 896px)"
              srcSet={theme === 'dark' ? darkMobileHeroImage : mobileHeroImage}
            />
            <img
              className={styles.heroImage}
              src={theme === 'dark' ? darkHeroImage : heroImage}
              alt=""
              width="2172"
              height="652"
            />
          </picture>
        </section>
      </div>

      <div className={`${sharedStyles.page} ${styles.home}`}>
        <section aria-labelledby="home-team">
          <h2 id="home-team" className={styles.sectionTitle}>
            {text.team}
          </h2>
          <div className={`${styles.grid} ${styles.teamGrid}`}>
            {homeMembers.map((member) => (
              <MemberCard
                key={member.slug}
                className={styles.visualCard}
                member={member}
                compact
              />
            ))}
            <Card
              color="midnight"
              className={`${styles.feature} ${styles.about}`}
            >
              <img
                src={aboutTop}
                srcSet={`${aboutTopSmall} 400w, ${aboutTop} 600w`}
                sizes="(min-width: 40rem) 15rem, 12rem"
                width="600"
                height="251"
                alt=""
                loading="lazy"
              />
              <div className={styles.aboutCopy}>
                <h3>{text.about}</h3>
                <p>{text.aboutText}</p>
                <Link data-link-motion to="/team">
                  {text.meetTeam}
                </Link>
              </div>
              <img
                src={aboutBottom}
                srcSet={`${aboutBottomSmall} 400w, ${aboutBottom} 600w`}
                sizes="(min-width: 40rem) 15rem, 12rem"
                width="600"
                height="250"
                alt=""
                loading="lazy"
              />
            </Card>
          </div>
        </section>

        <section aria-labelledby="home-projects">
          <div className={styles.sectionHeader}>
            <h2 id="home-projects" className={styles.sectionTitle}>
              {text.projects}
            </h2>
            <Link data-link-motion to="/projects" search={{}}>
              {text.allProjects}
            </Link>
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
            <Link data-link-motion to="/blog">
              {text.visitJournal}
            </Link>
            {journalPosts.length > 0 && (
              <div className={styles.articlePreviews}>
                {journalPosts.map((post) => (
                  <PostCard key={post.slug} post={post} compact />
                ))}
              </div>
            )}
          </Card>
          <Card
            color="midnight"
            className={`${styles.feature} ${styles.contact}`}
          >
            <div className={styles.contactIntro}>
              <div>
                <h2>{text.contact}</h2>
                <p>{text.contactText}</p>
              </div>
              <img
                className={styles.sunburst}
                src={contactSunburst}
                width="128"
                height="128"
                alt=""
                loading="lazy"
              />
            </div>
            <MemberContacts />
            <img
              className={styles.leaves}
              src={contactLeaves}
              srcSet={`${contactLeavesSmall} 144w, ${contactLeaves} 240w`}
              sizes="(max-width: 686px) 48px, (max-width: 1028px) 7vw, 72px"
              width="240"
              height="192"
              alt=""
              loading="lazy"
            />
          </Card>
        </div>
      </div>
    </div>
  )
}
