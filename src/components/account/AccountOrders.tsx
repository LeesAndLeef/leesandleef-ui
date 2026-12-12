import { useAddToCart } from '../../hooks/cart/useAddToCart'
import { useOrders } from '../../hooks/order/useOrders'
import { reorderLines } from '../../lib/orders'
import { AccountOrderRow } from './AccountOrderRow'
import { AccountPanelHead } from './AccountPanelHead'
import styles from './AccountOrders.module.css'

export function AccountOrders() {
  const { data: orders, isPending, isError, refetch } = useOrders()
  const addToCart = useAddToCart()

  return (
    <section aria-labelledby="account-orders" className={styles.root}>
      <AccountPanelHead
        id="account-orders"
        title="Orders"
        lede="Your boxes, newest first. Reorder a favourite in one click."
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
          {orders.map((order) => (
            <AccountOrderRow key={order.id} order={order} onReorder={() => addToCart(reorderLines(order.lines))} />
          ))}
        </div>
      )}
    </section>
  )
}
