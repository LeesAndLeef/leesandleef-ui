import { Link } from 'react-router-dom'
import { formatCurrency } from '../../lib/currency'
import { CLUB_ROUTE, HOME_ROUTE } from '../../routes'
import type { PlacedOrder } from '../../types'
import styles from './CheckoutConfirmation.module.css'

export function CheckoutConfirmation({ order, ageCheck }: Pick<PlacedOrder, 'order'> & { ageCheck: boolean }) {
  const steps = [
    ['Today', 'Order confirmed'],
    ['Friday', 'Packed by hand'],
    ['+1 day', 'Tracking link emailed'],
    ['2-5 days', ageCheck ? 'At your door, adult signature' : 'At your door'],
  ]

  return (
    <div className={`stack ${styles.root}`}>
      <div className={`hatch on-dark ${styles.hero}`}>
        <div className={`block ${styles.b1}`} />
        <div className={`block ${styles.b2}`} />
        <span className={`mono ${styles.number}`}>Order {order.number}</span>
        <h2 className={`disp ${styles.title}`}>Živjeli, {order.firstName}.</h2>
        <p className={styles.lede}>
          Your wine is reserved and will be packed on Friday. A confirmation is on its way to {order.email}.
        </p>
        <dl className={`glass ${styles.facts}`}>
          <div>
            <dt className="mono mono-sm">Delivery</dt>
            <dd>{order.shipName}</dd>
          </div>
          <div>
            <dt className="mono mono-sm">Paid with</dt>
            <dd>{order.payName}</dd>
          </div>
          <div>
            <dt className="mono mono-sm">Total</dt>
            <dd className={`disp ${styles.total}`}>{formatCurrency(order.total, { cents: true })}</dd>
          </div>
        </dl>
      </div>
      <ol className={`cells ${styles.timeline}`}>
        {steps.map(([when, what]) => (
          <li key={when}>
            <span className="mono">{when}</span>
            <span className={styles.what}>{what}</span>
          </li>
        ))}
      </ol>
      <div className="btn-row">
        <Link to={HOME_ROUTE} className="btn btn-primary btn-lg">
          Back to the shop
        </Link>
        <Link to={CLUB_ROUTE} className="btn btn-outline btn-lg">
          Turn this into a Club box →
        </Link>
      </div>
    </div>
  )
}
