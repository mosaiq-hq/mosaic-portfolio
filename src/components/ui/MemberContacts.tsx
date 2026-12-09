import baranIcon from '../../assets/decorations/footer-icon-baran.webp?no-inline'
import alirezaIcon from '../../assets/decorations/footer-icon-alireza.webp?no-inline'
import emailIcon from '../../assets/decorations/footer-icon-email.webp?no-inline'
import githubIcon from '../../assets/decorations/footer-icon-github.webp?no-inline'
import linkedinIcon from '../../assets/decorations/footer-icon-linkedin.webp?no-inline'
import { useLanguage } from '../../context/language'
import { members } from '../../data/members'
import sharedStyles from '../../styles/shared.module.css'
import styles from './MemberContacts.module.css'

const profileIcons: Readonly<Record<string, string>> = {
  baran: baranIcon,
  alireza: alirezaIcon,
}

const publicContacts = members.filter(
  ({ contact }) => contact?.email || contact?.githubUrl || contact?.linkedinUrl,
)

const copy = {
  en: { email: 'Email' },
  fa: { email: 'ایمیل' },
}

export function MemberContacts({ colorful = false }: { colorful?: boolean }) {
  const { language } = useLanguage()
  const text = copy[language]

  return (
    <ul className={styles.groups} role="list">
      {publicContacts.map(({ slug, name, contact }) => (
        <li key={slug}>
          <strong className={colorful ? styles.iconLabel : undefined}>
            {colorful && profileIcons[slug] && (
              <img
                className={sharedStyles.decorativeIcon}
                src={profileIcons[slug]}
                width="64"
                height="64"
                alt=""
                loading="lazy"
              />
            )}
            <bdi>{name[language]}</bdi>
          </strong>
          <ul className={styles.links} role="list">
            {contact?.email && (
              <li>
                <a
                  data-link-motion
                  data-social-icon={colorful ? undefined : 'email'}
                  className={colorful ? styles.iconLabel : undefined}
                  href={`mailto:${contact.email}`}
                  aria-label={`${text.email} · ${name[language]}`}
                >
                  {colorful && (
                    <img
                      className={sharedStyles.decorativeIcon}
                      src={emailIcon}
                      width="64"
                      height="64"
                      alt=""
                      loading="lazy"
                    />
                  )}
                  {text.email}
                </a>
              </li>
            )}
            {contact?.githubUrl && (
              <li>
                <a
                  data-link-motion
                  data-social-icon={colorful ? undefined : 'github'}
                  className={colorful ? styles.iconLabel : undefined}
                  href={contact.githubUrl}
                  aria-label={`GitHub · ${name[language]}`}
                >
                  {colorful && (
                    <img
                      className={sharedStyles.decorativeIcon}
                      src={githubIcon}
                      width="64"
                      height="64"
                      alt=""
                      loading="lazy"
                    />
                  )}
                  <bdi lang="en">GitHub</bdi>
                </a>
              </li>
            )}
            {contact?.linkedinUrl && (
              <li>
                <a
                  data-link-motion
                  data-social-icon={colorful ? undefined : 'linkedin'}
                  className={colorful ? styles.iconLabel : undefined}
                  href={contact.linkedinUrl}
                  aria-label={`LinkedIn · ${name[language]}`}
                >
                  {colorful && (
                    <img
                      className={sharedStyles.decorativeIcon}
                      src={linkedinIcon}
                      width="64"
                      height="64"
                      alt=""
                      loading="lazy"
                    />
                  )}
                  <bdi lang="en">LinkedIn</bdi>
                </a>
              </li>
            )}
          </ul>
        </li>
      ))}
    </ul>
  )
}
