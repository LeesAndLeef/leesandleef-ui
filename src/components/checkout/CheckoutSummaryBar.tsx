import type { ComponentProps } from 'react'
import { Link } from 'react-router-dom'
import { formatCurrency } from '../../lib/currency'
import { plural } from '../../lib/plural'
import { CART_ROUTE } from '../../routes'
import type { CartPricedLine } from '../../types'
import { ChevronIcon } from '../ui/ChevronIcon'
import { CheckoutLineList } from './CheckoutLineList'
import { CheckoutSummaryTotals } from './CheckoutSummaryTotals'
import styles from './CheckoutSummaryBar.module.css'

export function CheckoutSummaryBar({
  lines,
  count,
  ...totals
}: ComponentProps<typeof CheckoutSummaryTotals> & { lines: CartPricedLine[]; count: number }) {
  return (
    <details className={styles.root}>
      <summary className={styles.bar}>
        <span className={styles.title}>
          <span className="disp">In the box</span>
          <span className="mono label-muted">{plural(count, 'item')}</span>
        </span>
        <span className={`num ${styles.total}`}>{formatCurrency(totals.total, { cents: true })}</span>
        <span className={styles.chevron}>
          <ChevronIcon />
        </span>
      </summary>
      <div className={styles.body}>
        <CheckoutLineList lines={lines} />
        <CheckoutSummaryTotals {...totals} />
        {!totals.placed && (
          <Link to={CART_ROUTE} className={styles.edit}>
            Edit cart
          </Link>
        )}
      </div>
    </details>
  )
}
