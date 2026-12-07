import { useLanguage } from '../../context/language'
import sharedStyles from '../../styles/shared.module.css'
import styles from './MemberAvailability.module.css'

const label = {
  en: { available: 'Available for work', unavailable: 'Not available for work' },
  fa: { available: 'آمادهٔ همکاری', unavailable: 'فعلاً آمادهٔ همکاری نیست' },
}

export function MemberAvailability({ available }: { available: boolean }) {
  const { language } = useLanguage()

  const status = available ? 'available' : 'unavailable'
  return (
    <span className={`${sharedStyles.button} ${styles.badge}`} data-availability={status}>
      <span className={styles.icon} aria-hidden="true" />
      {label[language][status]}
    </span>
  )
}
