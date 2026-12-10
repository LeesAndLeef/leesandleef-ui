import type { z } from 'zod'
import type { CHECKOUT_DETAILS_SCHEMA } from './constants'

export type Pay = 'card' | 'wallet' | 'bank'

export type CheckoutDetails = z.infer<typeof CHECKOUT_DETAILS_SCHEMA>
