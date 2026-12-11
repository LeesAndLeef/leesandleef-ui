import { useElements, useStripe } from '@stripe/react-stripe-js'
import { useQueryClient } from '@tanstack/react-query'
import { useRef } from 'react'
import { QUERY_KEYS } from '../../constants'
import { ACCOUNT_ROUTE } from '../../routes'
import { ApiError } from '../../services/ApiError'
import { HTTP_STATUS } from '../../services/constants'
import { OrderService } from '../../services/order/OrderService'
import type { PlacedOrder, PlaceOrderInput } from '../../types'
import { useMutateData } from '../useMutateData'
import { usePlaceOrder } from './usePlaceOrder'

const paymentError = (message = 'Your payment didn’t go through. Please try again.') =>
  new ApiError(message, HTTP_STATUS.PAYMENT_FAILED)

export function useCheckoutPay() {
  const stripe = useStripe()
  const elements = useElements()
  const queryClient = useQueryClient()
  const { mutateAsync: placeOrder } = usePlaceOrder()
  const pending = useRef<{ key: string; placed: PlacedOrder } | null>(null)

  return useMutateData(async (input: PlaceOrderInput) => {
    if (elements) {
      const { error } = await elements.submit()
      if (error) throw paymentError(error.message)
    }
    const key = JSON.stringify(input)
    const placed = pending.current?.key === key ? pending.current.placed : await placeOrder(input)
    if (placed.payment.method === 'none') return placed
    pending.current = { key, placed }
    if (!stripe || !elements) throw paymentError('Card payments aren’t available right now.')
    const { error } = await stripe.confirmPayment({
      elements,
      clientSecret: placed.payment.clientSecret,
      confirmParams: { return_url: `${window.location.origin}${ACCOUNT_ROUTE}` },
      redirect: 'if_required',
    })
    if (error) throw paymentError(error.message)
    pending.current = null
    const order = await OrderService.create()
      .getOrder(placed.order.id)
      .catch(() => placed.order)
    await Promise.all(
      [QUERY_KEYS.CART, QUERY_KEYS.ORDERS].map((queryKey) => queryClient.invalidateQueries({ queryKey })),
    )
    return { ...placed, order }
  })
}
