import styles from './AccountOrderCancel.module.css'

export function AccountOrderCancel({
  number,
  busy,
  onConfirm,
  onKeep,
}: {
  number: string
  busy: boolean
  onConfirm: () => void
  onKeep: () => void
}) {
  return (
    <div className={styles.root} role="group" aria-label={`Cancel order ${number}`}>
      <p className={styles.question}>Cancel order {number}? It can’t be paid after that.</p>
      <div className="btn-row">
        <button type="button" className="btn btn-ink btn-sm" onClick={onConfirm} disabled={busy}>
          {busy ? 'Cancelling…' : 'Yes, cancel it'}
        </button>
        <button type="button" className="text-btn" onClick={onKeep} disabled={busy}>
          Keep it
        </button>
      </div>
    </div>
  )
}
