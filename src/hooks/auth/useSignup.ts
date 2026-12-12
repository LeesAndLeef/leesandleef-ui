import { AuthService } from '../../services/auth/AuthService'
import type { Account, SignupInput } from '../../types'
import { useSessionMutation } from './useSessionMutation'

export const useSignup = (onSuccess?: (account: Account) => void) =>
  useSessionMutation((input: SignupInput) => AuthService.create().signup(input), onSuccess)
