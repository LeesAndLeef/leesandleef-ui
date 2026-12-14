import { useState } from 'react'
import { useCancelOrder } from '../../hooks/order/useCancelOrder'
import { useStartOrderPayment } from '../../hooks/order/useStartOrderPayment'
import type { CustomerOrder } from '../../types'
import { FormError } from '../ui/FormError'
import { AccountOrderCancel } from './AccountOrderCancel'
import { AccountOrderPayment } from './AccountOrderPayment'
import { AccountOrderRow } from './AccountOrderRow'

export function AccountUnpaidOrder({ order }: { order: CustomerOrder }) {
  const start = useStartOrderPayment()
  const cancel = useCancelOrder()
  const [cancelling, setCancelling] = useState(false)
  const payment = start.data?.payment
  const clientSecret = payment?.method === 'stripe' ? payment.clientSecret : null
  const busy = start.isPending || cancel.isPending
  const error = start.error ?? cancel.error

  function pay() {
    setCancelling(false)
    cancel.reset()
    start.mutate(order.id)
  }

  function askToCancel() {
    start.reset()
    setCancelling(true)
  }

  const actions = clientSecret
    ? []
    : [
        { label: start.isPending ? 'Opening…' : 'Pay now', onClick: pay, disabled: busy },
        { label: 'Cancel order', onClick: askToCancel, disabled: busy || cancelling },
      ]

  const panel = (cancelling || error || clientSecret) && (
    <>
      {cancelling && (
        <AccountOrderCancel
          number={order.number}
          busy={cancel.isPending}
          onConfirm={() => cancel.mutate(order.id, { onSettled: () => setCancelling(false) })}
          onKeep={() => setCancelling(false)}
        />
      )}
      <FormError message={error?.message} />
      {clientSecret && (
        <AccountOrderPayment
          key={clientSecret}
          clientSecret={clientSecret}
          orderId={order.id}
          total={order.total}
          onClose={() => start.reset()}
        />
      )}
    </>
  )

  return <AccountOrderRow order={order} actions={actions} panel={panel || undefined} />
}
