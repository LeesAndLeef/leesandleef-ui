import { type Appearance, loadStripe } from '@stripe/stripe-js'
import { STRIPE_MIN_AMOUNT_CENTS } from '../constants'
import { ApiError } from '../services/ApiError'
import { HTTP_STATUS } from '../services/constants'
import { settings } from '../settings'
import type { PayMethod } from '../types'

export const stripePromise = settings.stripePublishableKey ? loadStripe(settings.stripePublishableKey) : null

export const paymentError = (message = 'Your payment didn’t go through. Please try again.') =>
  new ApiError(message, HTTP_STATUS.PAYMENT_FAILED)

export const toCents = (amount: number) => Math.max(Math.round(amount * 100), STRIPE_MIN_AMOUNT_CENTS)

export const payMethodFromStripe = (type: string): PayMethod =>
  type === 'apple_pay' || type === 'google_pay' ? 'wallet' : 'card'

const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim()

export const stripeAppearance = (): Appearance => ({
  theme: 'flat',
  variables: {
    colorPrimary: token('wine'),
    colorText: token('ink'),
    colorBackground: token('paper'),
    colorDanger: token('wine'),
    borderRadius: '0px',
    fontFamily: 'IBM Plex Sans, system-ui, sans-serif',
  },
  rules: {
    '.Input': { border: `1px solid ${token('ink')}` },
  },
})
