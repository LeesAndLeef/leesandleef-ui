import { useEffect } from 'react'
import { useCheckoutPay } from '../../hooks/order/useCheckoutPay'
import { usePendingOrder } from '../../hooks/order/usePendingOrder'
import { stripePromise } from '../../lib/stripe'
import type { PayMethod, PlacedOrder, PlaceOrderInput } from '../../types'
import { PaymentForm } from './PaymentForm'

export function CheckoutPaymentForm({
  input,
  open,
  total,
  needsAge,
  onStart,
  onPlaced,
}: {
  input: Omit<PlaceOrderInput, 'pay'>
  open: boolean
  total: number
  needsAge: boolean
  onStart: () => void
  onPlaced: (placed: PlacedOrder) => void
}) {
  const order = usePendingOrder()
  const { mutate: pay, isPending: paying, error, reset } = useCheckoutPay(order)

  useEffect(() => {
    if (!open || !stripePromise) return
    order.prepare({ ...input, pay: 'card' }, onStart)?.then(
      (placed) => placed.payment.method === 'none' && onPlaced(placed),
      () => undefined,
    )
  })

  function placeAndPay(payWith: PayMethod, onFailed?: () => void) {
    onStart()
    pay({ ...input, pay: payWith }, { onSuccess: onPlaced, onError: onFailed })
  }

  return (
    <PaymentForm
      total={total}
      needsAge={needsAge}
      paying={paying}
      error={error?.message}
      onPay={placeAndPay}
      onEdit={reset}
    />
  )
}
