import { useRef } from 'react'
import { orderKey } from '../../lib/checkout'
import type { PlaceOrderInput } from '../../types'
import type { PendingOrder, PendingOrderEntry } from './types'
import { usePlaceOrder } from './usePlaceOrder'

export function usePendingOrder(): PendingOrder {
  const { mutateAsync: placeOrder } = usePlaceOrder()
  const pending = useRef<PendingOrderEntry | null>(null)

  function start(input: PlaceOrderInput) {
    const entry: PendingOrderEntry = { key: orderKey(input), placed: placeOrder(input), failed: false }
    entry.placed.catch(() => {
      entry.failed = true
    })
    pending.current = entry
    return entry.placed
  }

  return {
    prepare: (input, onStart) => {
      if (pending.current?.key === orderKey(input)) return undefined
      onStart()
      return start(input)
    },
    take: (input) => {
      const entry = pending.current
      return entry && entry.key === orderKey(input) && !entry.failed ? entry.placed : start(input)
    },
  }
}
