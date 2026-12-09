import { useId } from 'react'
import { FieldShell } from './FieldShell'
import type { SelectFieldProps } from './types'
import styles from './SelectField.module.css'

export function SelectField({ label, hint, error, wide, id, options, ...props }: SelectFieldProps) {
  const errorId = `${useId()}-error`
  return (
    <FieldShell label={label} hint={hint} error={error} errorId={errorId} wide={wide}>
      <select
        className={`input ${styles.control}`}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...props}
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </FieldShell>
  )
}
