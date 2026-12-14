import { useAddToCart } from '../../hooks/cart/useAddToCart'
import { useOrders } from '../../hooks/order/useOrders'
import { reorderLines } from '../../lib/orders'
import { AccountOrderRow } from './AccountOrderRow'
import { AccountPanelHead } from './AccountPanelHead'
import { AccountUnpaidOrder } from './AccountUnpaidOrder'
import styles from './AccountOrders.module.css'

export function AccountOrders() {
  const { data: orders, isPending, isError, refetch } = useOrders()
  const addToCart = useAddToCart()

  return (
    <section aria-labelledby="account-orders" className={styles.root}>
      <AccountPanelHead
        id="account-orders"
        title="Orders"
        lede="Your boxes, newest first. Reorder a favourite in one click, or pay for one that’s still awaiting payment."
      />
      {isPending && <p className={styles.message}>Loading your orders…</p>}
      {isError && (
        <p className={styles.message}>
          We couldn’t load your orders.{' '}
          <button type="button" className="link-btn" onClick={() => refetch()}>
            Try again
          </button>
        </p>
      )}
      {orders?.length === 0 && <p className={styles.message}>No orders yet. Your first box will show up here.</p>}
      {orders && orders.length > 0 && (
        <div className={styles.list}>
          {orders.map((order) =>
            order.status === 'pending_payment' ? (
              <AccountUnpaidOrder key={order.id} order={order} />
            ) : (
              <AccountOrderRow
                key={order.id}
                order={order}
                actions={[{ label: 'Reorder', onClick: () => addToCart(reorderLines(order.lines)) }]}
              />
            ),
          )}
        </div>
      )}
    </section>
  )
}
