import type { ReactNode } from 'react'
import styles from './AccountStat.module.css'

export function AccountStat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={styles.root}>
      <dt className={`mono ${styles.label}`}>{label}</dt>
      <dd className={styles.value}>{children}</dd>
    </div>
  )
}
