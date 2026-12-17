import { OrderService } from '../../services/order/OrderService'
import { useMutateData } from '../useMutateData'
import { useRefreshOrders } from './useRefreshOrders'

export function useStartOrderPayment() {
  const refreshOrders = useRefreshOrders()
  return useMutateData((id: string) => OrderService.create().payOrder(id), {
    onSuccess: ({ payment }) => (payment.method === 'none' ? refreshOrders() : undefined),
  })
}
