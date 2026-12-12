import { formatCurrency } from '../../lib/currency'
import type { CartPricedLine } from '../../types'
import { CheckoutLineList } from './CheckoutLineList'
import styles from './CheckoutReview.module.css'

export function CheckoutReview({
  lines,
  total,
  contact,
  shipTo,
  delivery,
  giftNote,
  onContinue,
}: {
  lines: CartPricedLine[]
  total: number
  contact: string
  shipTo: string
  delivery: string
  giftNote: string | null
  onContinue: () => void
}) {
  return (
    <div className={styles.stepForm}>
      <CheckoutLineList lines={lines} />
      <dl className={styles.reviewRows}>
        <div>
          <dt className="mono label-muted">Contact</dt>
          <dd>{contact}</dd>
        </div>
        <div>
          <dt className="mono label-muted">Ship to</dt>
          <dd>{shipTo}</dd>
        </div>
        <div>
          <dt className="mono label-muted">Delivery</dt>
          <dd>{delivery}</dd>
        </div>
        {giftNote && (
          <div>
            <dt className="mono label-muted">Gift card</dt>
            <dd>“{giftNote}”</dd>
          </div>
        )}
        <div>
          <dt className="mono label-muted">Total</dt>
          <dd className={styles.total}>{formatCurrency(total, { cents: true })}</dd>
        </div>
      </dl>
      <button type="button" className="btn btn-primary btn-lg" onClick={onContinue}>
        Continue to payment →
      </button>
    </div>
  )
}
