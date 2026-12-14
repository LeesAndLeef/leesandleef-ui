import { useConfirmOrderPayment } from '../../hooks/order/useConfirmOrderPayment'
import { PaymentForm } from '../checkout/PaymentForm'

export function AccountOrderPaymentForm({
  orderId,
  total,
  onClose,
}: {
  orderId: string
  total: number
  onClose: () => void
}) {
  const { mutate: confirm, isPending: paying, error, reset } = useConfirmOrderPayment()

  return (
    <PaymentForm
      total={total}
      paying={paying}
      error={error?.message}
      onPay={(_method, onFailed) => confirm(orderId, { onError: onFailed })}
      onEdit={reset}
      aside={
        <button type="button" className="text-btn" onClick={onClose} disabled={paying}>
          Not now
        </button>
      }
    />
  )
}
