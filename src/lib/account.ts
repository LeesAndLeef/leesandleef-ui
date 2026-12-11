import type { Account, AccountSectionId } from '../types'

export const accountMenuMeta = (
  { address }: Pick<Account, 'address'>,
  orderCount?: number,
): Record<AccountSectionId, string> => ({
  details: 'Name, phone',
  address: address ? 'On file' : 'Not added',
  orders: orderCount === undefined ? '' : String(orderCount),
})
