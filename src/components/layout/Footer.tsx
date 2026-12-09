import { Link } from '@tanstack/react-router'
import logo from '../../assets/brand/mosaic-logo.svg'
import wave from '../../assets/decorations/footer-bottom-wave.webp'
import waveSmall from '../../assets/decorations/footer-bottom-wave-960.webp'
import { useLanguage } from '../../context/language'
import { mosaicProjectSlug } from '../../data/projects'
import { getProject } from '../../lib/relations'
import { MemberContacts } from '../ui/MemberContacts'
import styles from './Footer.module.css'
import { navigation } from './navigation'

const repositoryUrl = getProject(mosaicProjectSlug)?.repositoryUrl

const copy = {
  en: {
    brand: 'MOSAIC',
    invitation: "Let's build something together.",
    tagline: 'Different pieces. One vision.',
    explore: 'Explore',
    navigation: 'Footer navigation',
    connect: 'Connect',
    repository: 'MOSAIC Repository',
    attribution: 'Designed and built together.',
  },
  fa: {
    brand: 'موزاییک',
    invitation: 'بیایید با هم چیزی بسازیم.',
    tagline: 'قطعه‌های متفاوت، یک چشم‌انداز مشترک.',
    explore: 'دسترسی سریع',
    navigation: 'ناوبری پانوشت',
    connect: 'ارتباط با ما',
    repository: 'مخزن موزاییک',
    attribution: 'طراحی و توسعه توسط تیم موزاییک.',
  },
}

export function Footer({ showWave }: { showWave: boolean }) {
  const { language } = useLanguage()
  const text = copy[language]
  const year = new Intl.NumberFormat(language, { useGrouping: false }).format(
    new Date().getFullYear(),
  )

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.columns}>
          <div className={styles.intro}>
            <div className={styles.brand}>
              <img src={logo} alt="" width="48" height="48" loading="lazy" />
              <bdi lang={language}>{text.brand}</bdi>
            </div>
            <h2>{text.invitation}</h2>
            <p>{text.tagline}</p>
          </div>

          <nav aria-label={text.navigation}>
            <h2>{text.explore}</h2>
            <ul role="list">
              {navigation.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    data-link-motion
                    to={to}
                    activeOptions={{ exact: true, includeSearch: false }}
                  >
                    {label[language]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2>{text.connect}</h2>
            <MemberContacts />
            {repositoryUrl && (
              <a
                data-link-motion
                data-social-icon="github"
                className={styles.repository}
                href={repositoryUrl}
              >
                {text.repository}
              </a>
            )}
          </div>
        </div>

        <div className={styles.credits}>
          <small>
            © {year} <bdi lang={language}>{text.brand}</bdi>
          </small>
          <small>{text.attribution}</small>
        </div>
      </div>
      {showWave && (
        <div className={styles.wave}>
          <img
            src={wave}
            srcSet={`${waveSmall} 960w, ${wave} 1600w`}
            sizes="100vw"
            width="1600"
            height="533"
            alt=""
            loading="lazy"
          />
        </div>
      )}
    </footer>
  )
}
