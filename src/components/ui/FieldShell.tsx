import type { FieldShellProps } from './types'
import styles from './FieldShell.module.css'

export function FieldShell({ label, hint, error, errorId, wide, start, end, children }: FieldShellProps) {
  return (
    <div className={wide ? `${styles.field} ${styles.wide}` : styles.field}>
      <div className={styles.control}>
        <label className="fld">
          {hint ? (
            <span>
              {label} <span className="hint">{hint}</span>
            </span>
          ) : (
            label
          )}
          {children}
        </label>
        {start && <div className={styles.start}>{start}</div>}
        {end && <div className={styles.end}>{end}</div>}
      </div>
      {error && (
        <span id={errorId} role="alert" className={styles.error}>
          {error}
        </span>
      )}
    </div>
  )
}
