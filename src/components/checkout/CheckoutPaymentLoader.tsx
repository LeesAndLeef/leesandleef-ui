import styles from './CheckoutPaymentLoader.module.css'

export function CheckoutPaymentLoader() {
  return (
    <div className={styles.root} role="status">
      <span className="mono mono-sm">Loading secure payment…</span>
      <span className={styles.bar} aria-hidden="true" />
    </div>
  )
}
