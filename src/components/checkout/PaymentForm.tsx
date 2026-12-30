import { PaymentElement, useElements } from '@stripe/react-stripe-js'
import { type ReactNode, useRef, useState } from 'react'
import { useFollowHeight } from '../../hooks/useFollowHeight'
import { formatCurrency } from '../../lib/currency'
import { payMethodFromStripe, stripePromise } from '../../lib/stripe'
import type { PayMethod } from '../../types'
import { FormError } from '../ui/FormError'
import { CheckoutExpressPay } from './CheckoutExpressPay'
import { CheckoutForm } from './CheckoutForm'
import { CheckoutPaymentLoader } from './CheckoutPaymentLoader'
import styles from './PaymentForm.module.css'

export function PaymentForm({
  total,
  needsAge = false,
  paying,
  error,
  onPay,
  onEdit,
  aside,
}: {
  total: number
  needsAge?: boolean
  paying: boolean
  error?: string
  onPay: (method: PayMethod, onFailed?: () => void) => void
  onEdit: () => void
  aside?: ReactNode
}) {
  const elements = useElements()
  const [method, setMethod] = useState<PayMethod>('card')
  const [cardReady, setCardReady] = useState(false)
  const [walletsReady, setWalletsReady] = useState(false)
  const [loadError, setLoadError] = useState<string>()
  const loading = Boolean(stripePromise) && !(elements && cardReady && walletsReady)
  const boxRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  useFollowHeight(boxRef, contentRef)

  return (
    <CheckoutForm
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        onPay(method)
      }}
    >
      <div ref={boxRef} className={styles.payment} aria-busy={loading}>
        <div ref={contentRef} className={styles.paymentContent}>
          <div className={loading ? `${styles.methods} ${styles.concealed}` : styles.methods}>
            {elements && <CheckoutExpressPay onReady={() => setWalletsReady(true)} onConfirm={onPay} />}
            <div className={`hatch-w ${styles.cardPanel}`}>
              <div className={`block ${styles.cardPanelB}`} />
              <div className={styles.cardFields}>
                {elements ? (
                  <PaymentElement
                    onReady={() => setCardReady(true)}
                    onLoadError={({ error: failed }) => {
                      setLoadError(failed.message)
                      setCardReady(true)
                    }}
                    onChange={({ value }) => {
                      onEdit()
                      setMethod(payMethodFromStripe(value.type))
                    }}
                  />
                ) : (
                  !stripePromise && (
                    <p className={styles.unavailable}>
                      Stripe isn’t set up: stripePublishableKey is empty in the config.
                    </p>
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
      <FormError message={loadError ?? error} />
      <div className={styles.actions}>
        <button
          type="submit"
          className={`btn btn-primary ${styles.payBtn}`}
          disabled={paying || loading || Boolean(loadError)}
        >
          <span>{paying ? 'Paying…' : 'Pay now'}</span>
          <span className="disp">{formatCurrency(total, { cents: true })}</span>
        </button>
        {aside}
      </div>
    </CheckoutForm>
  )
}
