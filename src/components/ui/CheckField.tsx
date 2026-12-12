import { useId } from 'react'
import type { CheckFieldProps } from './types'
import styles from './CheckField.module.css'

export function CheckField({ error, children, ...props }: CheckFieldProps) {
  const errorId = `${useId()}-error`
  return (
    <div className={styles.field}>
      <label className={error ? `${styles.root} ${styles.invalid}` : styles.root}>
        <input
          type="checkbox"
          className={styles.box}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          {...props}
        />
        <span>{children}</span>
      </label>
      {error && (
        <span id={errorId} role="alert" className={styles.error}>
          {error}
        </span>
      )}
    </div>
  )
}
