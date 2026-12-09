import { Link } from '@tanstack/react-router'
import { useLanguage } from '../../context/language'
import { pictureSources } from '../../lib/pictureSources'
import type { Member } from '../../data/types'
import { Card } from './Card'
import { MemberAvailability } from './MemberAvailability'
import { TagList } from './TagList'
import sharedStyles from '../../styles/shared.module.css'
import styles from './MemberCard.module.css'

interface MemberCardProps {
  member: Member
  compact?: boolean
  headingLevel?: 2 | 3
  className?: string
}

const copy = {
  en: { resume: 'View Résumé' },
  fa: { resume: 'مشاهده رزومه' },
}

export function MemberCard({
  member,
  compact = false,
  headingLevel = 3,
  className,
}: MemberCardProps) {
  const { language } = useLanguage()
  const text = copy[language]
  const { slug, color, portrait } = member
  const name = member.name[language]
  const role = member.role[language]
  const skills = compact ? [] : member.skills.slice(0, 8)
  const contact = compact ? undefined : member.contact
  const NameHeading = headingLevel === 2 ? 'h2' : 'h3'
  const portraitSizes = compact
    ? '(max-width: 56rem) 40vw, min(30vw, 22rem)'
    : 'auto, (min-width: 48rem) 50vw, 100vw'

  return (
    <Card
      color={color}
      className={className ? `${styles.card} ${className}` : styles.card}
    >
      {portrait && (
        <img
          data-member-portrait={slug}
          className={styles.portrait}
          src={portrait.src}
          srcSet={pictureSources(portrait)}
          sizes={portrait.small ? portraitSizes : undefined}
          width={portrait.width}
          height={portrait.height}
          alt={portrait.alt[language]}
          loading={compact ? 'eager' : 'lazy'}
        />
      )}
      <NameHeading className={styles.name}>
        <bdi>{name}</bdi>
      </NameHeading>
      {role && <p className={styles.role}>{role}</p>}
      {!compact && <p>{member.bio[language]}</p>}
      <TagList items={skills} />
      <div className={styles.actions}>
        <Link
          className={`${sharedStyles.button} ${styles.resume}`}
          to="/team/$slug"
          params={{ slug }}
          aria-label={`${text.resume} · ${name}`}
        >
          {text.resume}
        </Link>
        {!compact && <MemberAvailability available={member.available} />}
        {(contact?.githubUrl || contact?.linkedinUrl) && (
          <div className={styles.socialLinks}>
            {contact.githubUrl && (
              <a
                data-link-motion
                data-social-icon="github"
                href={contact.githubUrl}
              >
                <bdi lang="en">GitHub</bdi>
              </a>
            )}
            {contact.linkedinUrl && (
              <a
                data-link-motion
                data-social-icon="linkedin"
                href={contact.linkedinUrl}
              >
                <bdi lang="en">LinkedIn</bdi>
              </a>
            )}
          </div>
        )}
      </div>
    </Card>
  )
}
