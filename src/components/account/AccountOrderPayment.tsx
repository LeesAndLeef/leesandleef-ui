import { Elements } from '@stripe/react-stripe-js'
import { stripeAppearance, stripePromise } from '../../lib/stripe'
import { AccountOrderPaymentForm } from './AccountOrderPaymentForm'
import styles from './AccountOrderPayment.module.css'

export function AccountOrderPayment({
  clientSecret,
  orderId,
  total,
  onClose,
}: {
  clientSecret: string
  orderId: string
  total: number
  onClose: () => void
}) {
  if (!stripePromise) return <p className={styles.unavailable}>Card payments aren’t available right now.</p>
  return (
    <Elements stripe={stripePromise} options={{ clientSecret, appearance: stripeAppearance() }}>
      <AccountOrderPaymentForm orderId={orderId} total={total} onClose={onClose} />
    </Elements>
  )
}
