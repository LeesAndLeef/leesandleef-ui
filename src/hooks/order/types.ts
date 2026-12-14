import type { PlacedOrder, PlaceOrderInput } from '../../types'

export interface PendingOrder {
  prepare: (input: PlaceOrderInput) => void
  take: (input: PlaceOrderInput) => Promise<PlacedOrder>
  clear: () => void
}

export interface PendingOrderEntry {
  key: string
  placed: Promise<PlacedOrder>
  failed: boolean
}
