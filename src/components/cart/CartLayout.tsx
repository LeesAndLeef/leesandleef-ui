import type { CartLayoutProps } from './types'
import styles from './CartLayout.module.css'

export function CartLayout({ main, summary, compactSummary, variant = 'cart' }: CartLayoutProps) {
  const isCheckout = variant === 'checkout'
  return (
    <section className={`section ${styles.bodyWrap}`}>
      <div className={`${styles.body} ${compactSummary ? styles.hasCompact : ''}`}>
        <div className={`${styles.main} ${isCheckout ? styles.checkoutMain : ''}`}>
          {compactSummary && <div className={styles.compactSummary}>{compactSummary}</div>}
          {main}
        </div>
        <aside aria-label="Order summary" className={styles.summary}>
          {summary}
        </aside>
      </div>
    </section>
  )
}
