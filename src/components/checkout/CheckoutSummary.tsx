import { Link } from 'react-router-dom'
import { useSite } from '../../hooks/site/useSite'
import { CART_ROUTE } from '../../routes'
import { COLORS } from '../../styles/colors'
import type { CartPricedLine, CartTotals, ShipOption } from '../../types'
import { CheckoutLineList } from './CheckoutLineList'
import { CheckoutSummaryTotals } from './CheckoutSummaryTotals'
import styles from './CheckoutSummary.module.css'

export function CheckoutSummary({
  lines,
  placed,
  totals,
  promo,
  delivery,
  total,
}: {
  lines: CartPricedLine[]
  placed: boolean
  totals: Pick<CartTotals, 'subtotal' | 'mixDiscount' | 'promoDiscount'>
  promo: string | null
  delivery: Pick<ShipOption, 'name' | 'price'>
  total: number
}) {
  const site = useSite()
  return (
    <>
      <div className={styles.summaryHead}>
        <span className="disp" style={{ fontSize: 26 }}>
          In the box
        </span>
        {!placed && (
          <Link to={CART_ROUTE} style={{ fontWeight: 600, fontSize: 14 }}>
            Edit cart
          </Link>
        )}
      </div>
      <CheckoutLineList lines={lines} />
      <CheckoutSummaryTotals placed={placed} totals={totals} promo={promo} delivery={delivery} total={total} />
      <div className={`hatch ${styles.insideBox}`}>
        <div className={`block ${styles.insideBoxB}`} />
        <div className={`glass ${styles.insideBoxInner}`}>
          <span className="mono mono-sm" style={{ color: COLORS.sage }}>
            Inside your box
          </span>
          <span style={{ fontSize: 15, lineHeight: 1.5 }}>
            The grower's handwritten notes on the harvest, and tasting cards for every bottle.
          </span>
        </div>
      </div>
      <ul className="square-list" style={{ fontSize: 13, gap: 10, color: COLORS.inkBody }}>
        <li>
          <span className="accent" aria-hidden="true">
            ■
          </span>
          Need help? <a href={`mailto:${site.email}`}>{site.email}</a>
        </li>
        <li>
          <span className="accent" aria-hidden="true">
            ■
          </span>
          Free replacement for corked bottles
        </li>
      </ul>
    </>
  )
}
