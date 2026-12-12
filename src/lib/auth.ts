import { AUTH_ERROR_MESSAGES } from './constants'
import type { AuthError } from './types'

const isAuthError = (value: string | null): value is AuthError =>
  value !== null && Object.hasOwn(AUTH_ERROR_MESSAGES, value)

export const authErrorMessage = (value: string | null) => (isAuthError(value) ? AUTH_ERROR_MESSAGES[value] : undefined)
