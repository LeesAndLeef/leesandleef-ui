import type { ReactNode } from 'react'
import { formatCurrency } from '../../lib/currency'
import { formatOrderDate, orderItemCount, orderItemsSummary } from '../../lib/orders'
import type { CustomerOrder } from '../../types'
import { Bottle } from '../illustrations/Bottle'
import { ORDER_STATUS_LABELS, ORDER_THUMB_LIMIT } from './constants'
import type { OrderAction } from './types'
import styles from './AccountOrderRow.module.css'

export function AccountOrderRow({
  order,
  actions,
  panel,
}: {
  order: Pick<CustomerOrder, 'number' | 'createdAt' | 'lines' | 'status' | 'total'>
  actions: OrderAction[]
  panel?: ReactNode
}) {
  const count = orderItemCount(order.lines)
  return (
    <article className={styles.root}>
      <div className={styles.info}>
        <span className={`mono ${styles.meta}`}>
          {order.number} · <time dateTime={order.createdAt}>{formatOrderDate(order.createdAt)}</time>
        </span>
        <span className={styles.title}>
          {count} item{count === 1 ? '' : 's'}
        </span>
        <span className={styles.items}>{orderItemsSummary(order.lines)}</span>
      </div>
      <div className={styles.thumbs} aria-hidden="true">
        {order.lines.slice(0, ORDER_THUMB_LIMIT).map((line) => (
          <span key={line.key} className={`hatch ${styles.thumb}`}>
            <Bottle glass={line.glass ?? 'currentColor'} width={12} height={40} detail="silhouette" />
          </span>
        ))}
      </div>
      <div className={styles.end}>
        <span className={`mono ${styles.status} ${styles[order.status]}`}>{ORDER_STATUS_LABELS[order.status]}</span>
        <span className={`disp ${styles.total}`}>{formatCurrency(order.total, { cents: true })}</span>
        {actions.map(({ label, onClick, disabled }) => (
          <button key={label} type="button" className={styles.action} onClick={onClick} disabled={disabled}>
            {label}
          </button>
        ))}
      </div>
      {panel && <div className={styles.panel}>{panel}</div>}
    </article>
  )
}
