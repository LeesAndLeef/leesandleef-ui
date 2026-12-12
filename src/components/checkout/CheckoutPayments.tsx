import { Elements } from '@stripe/react-stripe-js'
import type { ReactNode } from 'react'
import { DEFAULT_CURRENCY } from '../../constants'
import { stripeAppearance, stripePromise, toCents } from '../../lib/stripe'

export function CheckoutPayments({ total, children }: { total: number; children: ReactNode }) {
  return (
    <Elements
      stripe={stripePromise}
      options={{
        mode: 'payment',
        amount: toCents(total),
        currency: DEFAULT_CURRENCY.toLowerCase(),
        appearance: stripeAppearance(),
      }}
    >
      {children}
    </Elements>
  )
}
