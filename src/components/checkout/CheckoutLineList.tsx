import { formatCurrency } from '../../lib/currency'
import type { CartPricedLine } from '../../types'
import { ProductThumb } from '../product/ProductThumb'
import styles from './CheckoutLineList.module.css'

export function CheckoutLineList({ lines }: { lines: CartPricedLine[] }) {
  return (
    <ul className={styles.root}>
      {lines.map((l) => (
        <li key={l.key}>
          <span className={`hatch ${styles.thumb}`}>
            <ProductThumb line={l} size="sm" />
            <span className={`mono ${styles.qty}`}>{l.qty}</span>
          </span>
          <span className={`stack ${styles.text}`}>
            <span className={styles.name}>{l.name}</span>
            <span className={`label-muted ${styles.meta}`}>{l.meta}</span>
          </span>
          <span className={`num ${styles.price}`}>{formatCurrency(l.total)}</span>
        </li>
      ))}
    </ul>
  )
}
