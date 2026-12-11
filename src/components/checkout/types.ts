import type { z } from 'zod'
import type { CartPricedLine } from '../../types'
import type { CHECKOUT_DETAILS_SCHEMA } from './constants'

export type CheckoutDetails = z.infer<typeof CHECKOUT_DETAILS_SCHEMA>

export interface PlacedCart {
  lines: CartPricedLine[]
  count: number
  ageCheck: boolean
}
