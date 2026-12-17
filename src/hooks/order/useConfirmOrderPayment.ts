import { useElements, useStripe } from '@stripe/react-stripe-js'
import { paymentError } from '../../lib/stripe'
import { ACCOUNT_ROUTE } from '../../routes'
import { OrderService } from '../../services/order/OrderService'
import { useMutateData } from '../useMutateData'
import { useRefreshOrders } from './useRefreshOrders'

export function useConfirmOrderPayment() {
  const stripe = useStripe()
  const elements = useElements()
  const refreshOrders = useRefreshOrders()

  return useMutateData(
    async (id: string) => {
      if (!stripe || !elements) throw paymentError('Card payments aren’t available right now.')
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: { return_url: `${window.location.origin}${ACCOUNT_ROUTE}` },
        redirect: 'if_required',
      })
      if (error) throw paymentError(error.message)
      await OrderService.create()
        .getOrder(id)
        .catch(() => undefined)
    },
    { onSuccess: refreshOrders },
  )
}
