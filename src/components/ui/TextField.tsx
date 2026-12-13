import { useId } from 'react'
import { FieldShell } from './FieldShell'
import type { TextFieldProps } from './types'
import styles from './TextField.module.css'

export function TextField({
  label,
  hint,
  error,
  wide,
  start,
  end,
  id,
  className,
  'aria-describedby': describedBy,
  ...props
}: TextFieldProps) {
  const errorId = `${useId()}-error`
  const describedByIds = [error && errorId, describedBy].filter(Boolean).join(' ')
  return (
    <FieldShell label={label} hint={hint} error={error} errorId={errorId} wide={wide} start={start} end={end}>
      <input
        className={className ? `input ${styles.control} ${className}` : `input ${styles.control}`}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedByIds || undefined}
        {...props}
      />
    </FieldShell>
  )
}
