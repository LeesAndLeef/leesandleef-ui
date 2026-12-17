import type { PlacedOrder, PlaceOrderInput } from '../../types'

export interface PendingOrder {
  prepare: (input: PlaceOrderInput, onStart: () => void) => Promise<PlacedOrder> | undefined
  take: (input: PlaceOrderInput) => Promise<PlacedOrder>
}

export interface PendingOrderEntry {
  key: string
  placed: Promise<PlacedOrder>
  failed: boolean
}
