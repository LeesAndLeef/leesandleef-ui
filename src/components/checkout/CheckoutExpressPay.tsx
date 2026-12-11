import { ExpressCheckoutElement } from '@stripe/react-stripe-js'
import { useState } from 'react'
import { payMethodFromStripe } from '../../lib/stripe'
import type { PayMethod } from '../../types'
import { EXPRESS_CHECKOUT_OPTIONS } from './constants'
import styles from './CheckoutExpressPay.module.css'

export function CheckoutExpressPay({
  onReady,
  onConfirm,
}: {
  onReady: () => void
  onConfirm: (pay: PayMethod, paymentFailed: () => void) => void
}) {
  const [available, setAvailable] = useState(false)
  return (
    <div className={available ? styles.root : styles.hidden}>
      <ExpressCheckoutElement
        options={EXPRESS_CHECKOUT_OPTIONS}
        onReady={({ availablePaymentMethods }) => {
          setAvailable(Boolean(availablePaymentMethods))
          onReady()
        }}
        onLoadError={onReady}
        onConfirm={({ expressPaymentType, paymentFailed }) =>
          onConfirm(payMethodFromStripe(expressPaymentType), () => paymentFailed())
        }
      />
      <p className={`mono mono-sm label-muted ${styles.divider}`}>or pay by card</p>
    </div>
  )
}
