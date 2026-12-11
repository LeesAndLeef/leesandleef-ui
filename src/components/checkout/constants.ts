import type { StripeExpressCheckoutElementOptions } from '@stripe/stripe-js'
import { z } from 'zod'
import { EMAIL_SCHEMA, PERSON_NAME_SCHEMA, PHONE_SCHEMA } from '../../constants'

export const STEP_LABELS = ['Details', 'Delivery', 'Review', 'Payment']

export const CHECKOUT_DETAILS_SCHEMA = z.object({
  first: PERSON_NAME_SCHEMA,
  last: PERSON_NAME_SCHEMA,
  email: EMAIL_SCHEMA,
  phone: PHONE_SCHEMA,
  age: z.boolean(),
  news: z.boolean(),
})

export const ADULT_CHECKOUT_DETAILS_SCHEMA = CHECKOUT_DETAILS_SCHEMA.extend({
  age: z.boolean().refine(Boolean, 'Please confirm your age to continue.'),
})

export const PAID_LEDE = 'Your wine is reserved and will be packed on Friday. A confirmation is on its way to'

export const TRANSFER_LEDE =
  'Your order is reserved until your transfer arrives. The payment details are on their way to'

export const EXPRESS_CHECKOUT_OPTIONS: StripeExpressCheckoutElementOptions = {
  paymentMethods: { applePay: 'always', googlePay: 'always' },
  buttonHeight: 52,
  layout: { maxColumns: 2, overflow: 'never' },
}
