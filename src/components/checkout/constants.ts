import { z } from 'zod'
import { EMAIL_SCHEMA, PERSON_NAME_SCHEMA, PHONE_SCHEMA } from '../../constants'
import type { Pay } from './types'

export const PAY_NAMES: Record<Pay, string> = { card: 'Card', wallet: 'Apple / Google Pay', bank: 'Bank transfer' }

export const STEP_LABELS = ['Details', 'Delivery', 'Payment', 'Review']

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
