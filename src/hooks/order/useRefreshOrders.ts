import { useQueryClient } from '@tanstack/react-query'
import { QUERY_KEYS } from '../../constants'

export function useRefreshOrders() {
  const queryClient = useQueryClient()
  return () =>
    Promise.all(
      [QUERY_KEYS.ORDERS, QUERY_KEYS.CART].map((queryKey) => queryClient.invalidateQueries({ queryKey })),
    ).then(() => undefined)
}
