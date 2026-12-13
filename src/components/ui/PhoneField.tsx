import { type ChangeEvent, useState } from 'react'
import { flushSync } from 'react-dom'
import { DEFAULT_PHONE_COUNTRY } from '../../constants'
import { editPhone, examplePhone, formatPhoneInput, joinPhone, splitPhone } from '../../lib/phone'
import { PhoneCountryPicker } from './PhoneCountryPicker'
import { TextField } from './TextField'
import type { PhoneFieldProps } from './types'
import styles from './PhoneField.module.css'

export function PhoneField({
  value,
  onChange,
  defaultCountry = DEFAULT_PHONE_COUNTRY,
  className,
  ...props
}: PhoneFieldProps) {
  const [initial] = useState(() => splitPhone(value, defaultCountry))
  const [country, setCountry] = useState(initial.country)
  const [national, setNational] = useState(initial.national)
  const [shown, setShown] = useState(value)

  if (value !== shown) {
    const next = splitPhone(value, country)
    setShown(value)
    setCountry(next.country)
    setNational(next.national)
  }

  function update(nextCountry: typeof country, nextNational: string) {
    const joined = joinPhone(nextCountry, nextNational)
    setCountry(nextCountry)
    setNational(nextNational)
    setShown(joined)
    onChange(joined)
  }

  function type(event: ChangeEvent<HTMLInputElement>) {
    const input = event.target
    const edit = editPhone(country, {
      previous: national,
      value: input.value,
      caret: input.selectionStart ?? input.value.length,
      forward: event.nativeEvent instanceof InputEvent && event.nativeEvent.inputType === 'deleteContentForward',
    })
    flushSync(() => update(edit.country, edit.value))
    input.value = edit.value
    input.setSelectionRange(edit.caret, edit.caret)
  }

  return (
    <TextField
      {...props}
      type="tel"
      autoComplete="tel-national"
      className={className ? `${styles.input} ${className}` : styles.input}
      placeholder={examplePhone(country)}
      value={national}
      onChange={type}
      start={
        <PhoneCountryPicker country={country} onSelect={(next) => update(next, formatPhoneInput(next, national))} />
      }
    />
  )
}
