import { formatCurrency } from '../../lib/currency'
import type { CartTotals, ShipOption } from '../../types'
import { SummaryRow } from '../ui/SummaryRow'
import styles from './CheckoutSummaryTotals.module.css'

export function CheckoutSummaryTotals({
  placed,
  totals,
  promo,
  delivery,
  total,
}: {
  placed: boolean
  totals: Pick<CartTotals, 'subtotal' | 'mixDiscount' | 'promoDiscount'>
  promo: string | null
  delivery: Pick<ShipOption, 'name' | 'price'>
  total: number
}) {
  return (
    <div className={styles.root}>
      {!placed && (
        <div className={`stack ${styles.rows}`}>
          <SummaryRow variant="checkout" label="Subtotal" value={formatCurrency(totals.subtotal, { cents: true })} />
          {totals.mixDiscount > 0 && (
            <SummaryRow
              variant="checkout"
              label="Mix 6 · −10% wine"
              value={'−' + formatCurrency(totals.mixDiscount, { cents: true })}
            />
          )}
          {totals.promoDiscount > 0 && (
            <SummaryRow
              variant="checkout"
              label={`Promo ${promo}`}
              value={'−' + formatCurrency(totals.promoDiscount, { cents: true })}
            />
          )}
          <SummaryRow
            variant="checkout"
            label={`Delivery · ${delivery.name}`}
            value={delivery.price ? formatCurrency(delivery.price, { cents: true }) : 'Free'}
          />
        </div>
      )}
      <div className={styles.total}>
        <span className={styles.totalLabel}>Total</span>
        <span className="disp">{formatCurrency(total, { cents: true })}</span>
      </div>
      <span className={`mono label-muted ${styles.vat}`}>VAT included</span>
    </div>
  )
}
