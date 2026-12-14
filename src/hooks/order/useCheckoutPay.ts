import { useElements, useStripe } from '@stripe/react-stripe-js'
import { useQueryClient } from '@tanstack/react-query'
import { QUERY_KEYS } from '../../constants'
import { paymentError } from '../../lib/stripe'
import { ACCOUNT_ROUTE } from '../../routes'
import { OrderService } from '../../services/order/OrderService'
import type { PlaceOrderInput } from '../../types'
import { useMutateData } from '../useMutateData'
import type { PendingOrder } from './types'

export function useCheckoutPay(order: PendingOrder) {
  const stripe = useStripe()
  const elements = useElements()
  const queryClient = useQueryClient()

  return useMutateData(async (input: PlaceOrderInput) => {
    if (elements) {
      const { error } = await elements.submit()
      if (error) throw paymentError(error.message)
    }
    const placed = await order.take(input)
    if (placed.payment.method === 'none') {
      order.clear()
      return placed
    }
    if (!stripe || !elements) throw paymentError('Card payments aren’t available right now.')
    const { error } = await stripe.confirmPayment({
      elements,
      clientSecret: placed.payment.clientSecret,
      confirmParams: { return_url: `${window.location.origin}${ACCOUNT_ROUTE}` },
      redirect: 'if_required',
    })
    if (error) throw paymentError(error.message)
    order.clear()
    const paid = await OrderService.create()
      .getOrder(placed.order.id)
      .catch(() => placed.order)
    await Promise.all(
      [QUERY_KEYS.CART, QUERY_KEYS.ORDERS].map((queryKey) => queryClient.invalidateQueries({ queryKey })),
    )
    return { ...placed, order: paid }
  })
}
