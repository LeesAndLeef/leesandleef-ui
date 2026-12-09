import type { ReactNode } from 'react'
import { twoDigits } from '../../lib/countdown'
import styles from './AuthPanel.module.css'

export function AuthPanel({
  eyebrow,
  title,
  lede,
  perks,
  note,
  formTitle,
  decor,
  footer,
  footerNote,
  children,
}: {
  eyebrow: string
  title: string
  lede: string
  perks: readonly string[]
  note?: string
  formTitle: string
  decor: 'login' | 'signup'
  footer: ReactNode
  footerNote?: string
  children: ReactNode
}) {
  return (
    <section className={`gridbg ${styles.section}`}>
      <div className={`container ${styles.root}`}>
        <div className={styles.intro}>
          <span className="mono label-wine">{eyebrow}</span>
          <h1 className={`disp ${styles.title}`}>
            {title}
            <span className="accent">.</span>
          </h1>
          <p className={styles.lede}>{lede}</p>
          <ul className={styles.perks}>
            {perks.map((perk, index) => (
              <li key={perk}>
                <span className="mono label-wine">{twoDigits(index + 1)}</span>
                {perk}
              </li>
            ))}
          </ul>
          {note && <p className={`mono ${styles.note}`}>{note}</p>}
        </div>
        <div className={`hatch ${styles.panel} ${styles[decor]}`}>
          <div className={styles.card}>
            <h2 className={`disp ${styles.formTitle}`}>{formTitle}</h2>
            {children}
            <div className={styles.footer}>
              <p>{footer}</p>
              {footerNote && <p className={`mono ${styles.note}`}>{footerNote}</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
