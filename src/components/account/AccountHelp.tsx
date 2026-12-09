import { useSite } from '../../hooks/site/useSite'
import styles from './AccountHelp.module.css'

export function AccountHelp() {
  const { email } = useSite()
  return (
    <div className={`hatch ${styles.root}`}>
      <span className={styles.block} aria-hidden="true" />
      <div className={`glass ${styles.card}`}>
        <span className={`mono ${styles.label}`}>Need help?</span>
        <span>
          Questions about an order or delivery: <a href={`mailto:${email}`}>{email}</a>
        </span>
      </div>
    </div>
  )
}
