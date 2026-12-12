import { skipToken } from '@tanstack/react-query'
import { QUERY_KEYS } from '../../constants'
import { OrderService } from '../../services/order/OrderService'
import { useGetData } from '../useGetData'

export const useOrders = (enabled = true) =>
  useGetData(QUERY_KEYS.ORDERS, enabled ? (signal) => OrderService.create().getOrders(signal) : skipToken)
