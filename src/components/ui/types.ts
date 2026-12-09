import type { ComponentProps, ReactNode } from 'react'

interface FieldText {
  label: string
  hint?: string
  error?: string
  wide?: boolean
}

export interface FieldShellProps extends FieldText {
  errorId: string
  end?: ReactNode
  children: ReactNode
}

export type TextFieldProps = ComponentProps<'input'> & FieldText & { end?: ReactNode }

export type PasswordFieldProps = Omit<TextFieldProps, 'type' | 'end'>

export type CheckFieldProps = Omit<ComponentProps<'input'>, 'type' | 'children'> & {
  error?: string
  children: ReactNode
}

export type SelectFieldProps = ComponentProps<'select'> & FieldText & { options: readonly string[] }
