import type { CountryCode } from 'libphonenumber-js/max'
import type { ComponentProps, ReactNode } from 'react'
import type { PhoneCountry } from '../../lib/types'

interface FieldText {
  label: string
  hint?: string
  error?: string
  wide?: boolean
}

export interface FieldShellProps extends FieldText {
  errorId: string
  start?: ReactNode
  end?: ReactNode
  children: ReactNode
}

export type TextFieldProps = ComponentProps<'input'> & FieldText & { start?: ReactNode; end?: ReactNode }

export type PasswordFieldProps = Omit<TextFieldProps, 'type' | 'end'>

export type CheckFieldProps = Omit<ComponentProps<'input'>, 'type' | 'children'> & {
  error?: string
  children: ReactNode
}

export type SelectFieldProps = ComponentProps<'select'> & FieldText & { options: readonly string[] }

export type PhoneFieldProps = Omit<TextFieldProps, 'value' | 'onChange' | 'type' | 'start' | 'end'> & {
  value: string
  onChange: (value: string) => void
  defaultCountry?: CountryCode
}

export interface PhoneCountryPickerProps {
  country: CountryCode
  onSelect: (country: CountryCode) => void
}

export interface PhoneCountryOptionProps {
  id: string
  country: PhoneCountry
  active: boolean
  selected: boolean
  onChoose: () => void
  onHover: () => void
}
