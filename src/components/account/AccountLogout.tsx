import type { Account } from '../../types'
import styles from './AccountLogout.module.css'

export function AccountLogout({
  email,
  pending,
  onLogout,
}: Pick<Account, 'email'> & { pending: boolean; onLogout: () => void }) {
  return (
    <section className={styles.root}>
      <div className={`container ${styles.inner}`}>
        <span className={`mono ${styles.who}`}>Signed in as {email}</span>
        <button type="button" className={styles.button} disabled={pending} onClick={onLogout}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M10 4H4v16h6" />
            <path d="M14 8l4 4-4 4" />
            <path d="M18 12H9" />
          </svg>
          {pending ? 'Logging out…' : 'Log out'}
        </button>
      </div>
    </section>
  )
}
