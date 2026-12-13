import { type ChangeEvent, type FocusEvent, useState } from 'react'
import { DEFAULT_PHONE_COUNTRY } from '../../constants'
import { acceptsPhoneInput, examplePhone, formatPhone, joinPhone, splitPhone } from '../../lib/phone'
import { PhoneCountryPicker } from './PhoneCountryPicker'
import { TextField } from './TextField'
import type { PhoneFieldProps } from './types'
import styles from './PhoneField.module.css'

export function PhoneField({
  value,
  onChange,
  onBlur,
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
    const { value: text, selectionStart } = event.target
    if (!acceptsPhoneInput(country, text)) return
    update(country, selectionStart === text.length ? formatPhone(country, text) : text)
  }

  function leave(event: FocusEvent<HTMLInputElement>) {
    const spaced = formatPhone(country, national)
    if (spaced !== national) update(country, spaced)
    onBlur?.(event)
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
      onBlur={leave}
      start={<PhoneCountryPicker country={country} onSelect={(next) => update(next, formatPhone(next, national))} />}
    />
  )
}
