import { useState } from 'react'
import { TextField } from './TextField'
import type { PasswordFieldProps } from './types'
import styles from './PasswordField.module.css'

export function PasswordField({ className, ...props }: PasswordFieldProps) {
  const [shown, setShown] = useState(false)
  return (
    <TextField
      {...props}
      type={shown ? 'text' : 'password'}
      className={className ? `${styles.input} ${className}` : styles.input}
      end={
        <button
          type="button"
          className={styles.toggle}
          aria-label={shown ? 'Hide password' : 'Show password'}
          aria-pressed={shown}
          onClick={() => setShown((s) => !s)}
        >
          {shown ? 'Hide' : 'Show'}
        </button>
      }
    />
  )
}
