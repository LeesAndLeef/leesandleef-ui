import { twoDigits } from '../../lib/countdown'
import type { AccountSectionId } from '../../types'
import { ACCOUNT_SECTIONS } from './constants'
import styles from './AccountMenu.module.css'

export function AccountMenu({
  current,
  meta,
  onPick,
}: {
  current: AccountSectionId
  meta: Record<AccountSectionId, string>
  onPick: (id: AccountSectionId) => void
}) {
  return (
    <nav aria-label="Account sections" className={styles.root}>
      {ACCOUNT_SECTIONS.map((section, index) => (
        <button
          key={section.id}
          type="button"
          className={section.id === current ? `${styles.item} ${styles.current}` : styles.item}
          aria-current={section.id === current ? 'true' : undefined}
          onClick={() => onPick(section.id)}
        >
          <span className={styles.label}>
            <span className={`mono ${styles.num}`}>{twoDigits(index + 1)}</span>
            {section.label}
          </span>
          <span className={`mono ${styles.meta}`}>{meta[section.id]}</span>
        </button>
      ))}
    </nav>
  )
}
