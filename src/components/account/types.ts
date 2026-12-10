import type { z } from 'zod'
import type { DETAILS_SCHEMA, LOGIN_SCHEMA, SIGNUP_SCHEMA } from './constants'

export type LoginValues = z.infer<typeof LOGIN_SCHEMA>

export type SignupValues = z.infer<typeof SIGNUP_SCHEMA>

export type DetailsValues = z.infer<typeof DETAILS_SCHEMA>

export interface PasswordRule {
  label: string
  message: string
  pattern: RegExp
}

export type AccountSectionId = 'details' | 'address' | 'orders'

export interface AccountSection {
  id: AccountSectionId
  label: string
}
