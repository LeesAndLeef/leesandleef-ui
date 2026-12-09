import { DEFAULT_LOCALE } from '../constants'
import type { CartLinesInput, CustomerOrder, OrderLine } from '../types'

const orderDate = new Intl.DateTimeFormat(DEFAULT_LOCALE, { day: 'numeric', month: 'short', year: 'numeric' })

export const formatOrderDate = (iso: CustomerOrder['createdAt']) => orderDate.format(new Date(iso))

export const orderItemsSummary = (lines: readonly Pick<OrderLine, 'name' | 'qty'>[]) =>
  lines.map(({ name, qty }) => (qty > 1 ? `${name} ×${qty}` : name)).join(' · ')

export const orderItemCount = (lines: readonly Pick<OrderLine, 'qty'>[]) =>
  lines.reduce((count, { qty }) => count + qty, 0)

export const reorderLines = (lines: readonly OrderLine[]): CartLinesInput =>
  lines.filter((line) => line.item).map(({ id, qty, option }) => ({ id, qty, option }))
