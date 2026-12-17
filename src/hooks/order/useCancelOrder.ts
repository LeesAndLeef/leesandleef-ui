import { OrderService } from '../../services/order/OrderService'
import { useMutateData } from '../useMutateData'
import { useRefreshOrders } from './useRefreshOrders'

export function useCancelOrder() {
  const refreshOrders = useRefreshOrders()
  return useMutateData((id: string) => OrderService.create().cancelOrder(id), { onSuccess: refreshOrders })
}
