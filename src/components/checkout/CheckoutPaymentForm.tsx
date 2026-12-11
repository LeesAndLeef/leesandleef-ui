import { PaymentElement, useElements } from '@stripe/react-stripe-js'
import { useRef, useState } from 'react'
import { useCheckoutPay } from '../../hooks/order/useCheckoutPay'
import { useFollowHeight } from '../../hooks/useFollowHeight'
import { formatCurrency } from '../../lib/currency'
import { payMethodFromStripe, stripePromise } from '../../lib/stripe'
import type { PayMethod, PlacedOrder, PlaceOrderInput } from '../../types'
import { FormError } from '../ui/FormError'
import { CheckoutExpressPay } from './CheckoutExpressPay'
import { CheckoutForm } from './CheckoutForm'
import { CheckoutPaymentLoader } from './CheckoutPaymentLoader'
import styles from './CheckoutPaymentForm.module.css'

export function CheckoutPaymentForm({
  input,
  total,
  needsAge,
  onStart,
  onPlaced,
}: {
  input: Omit<PlaceOrderInput, 'pay'>
  total: number
  needsAge: boolean
  onStart: () => void
  onPlaced: (placed: PlacedOrder) => void
}) {
  const elements = useElements()
  const { mutate: pay, isPending: paying, error, reset } = useCheckoutPay()
  const [method, setMethod] = useState<PayMethod>('card')
  const [cardReady, setCardReady] = useState(false)
  const [walletsReady, setWalletsReady] = useState(false)
  const loading = Boolean(stripePromise) && !(elements && cardReady && walletsReady)
  const boxRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  useFollowHeight(boxRef, contentRef)

  function placeAndPay(payWith: PayMethod, onFailed?: () => void) {
    onStart()
    pay({ ...input, pay: payWith }, { onSuccess: onPlaced, onError: onFailed })
  }

  return (
    <CheckoutForm
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        placeAndPay(method)
      }}
    >
      <div ref={boxRef} className={styles.payment} aria-busy={loading}>
        <div ref={contentRef} className={styles.paymentContent}>
          <div className={loading ? `${styles.methods} ${styles.concealed}` : styles.methods}>
            {elements && <CheckoutExpressPay onReady={() => setWalletsReady(true)} onConfirm={placeAndPay} />}
            <div className={`hatch-w ${styles.cardPanel}`}>
              <div className={`block ${styles.cardPanelB}`} />
              <div className={styles.cardFields}>
                {elements ? (
                  <PaymentElement
                    onReady={() => setCardReady(true)}
                    onLoadError={() => setCardReady(true)}
                    onChange={({ value }) => {
                      reset()
                      setMethod(payMethodFromStripe(value.type))
                    }}
                  />
                ) : (
                  !stripePromise && (
                    <p className={styles.unavailable}>Stripe isn’t set up: VITE_STRIPE_PUBLISHABLE_KEY is empty.</p>
                  )
                )}
              </div>
            </div>
          </div>
          {loading && <CheckoutPaymentLoader />}
        </div>
      </div>
      <span className="mono mono-sm label-muted">
        Card, Apple Pay and Google Pay through Stripe — we never see or store your card number.
      </span>
      <p className={`label-muted ${styles.terms}`}>
        By paying you agree to our terms of sale
        {needsAge ? ' and confirm you are of legal drinking age in the destination country.' : '.'}
      </p>
      <FormError message={error?.message} />
      <button type="submit" className={`btn btn-primary ${styles.payBtn}`} disabled={paying || loading}>
        <span>{paying ? 'Paying…' : 'Pay now'}</span>
        <span className="disp">{formatCurrency(total, { cents: true })}</span>
      </button>
    </CheckoutForm>
  )
}
