import { AuthService } from '../../services/auth/AuthService'
import type { Account, LoginInput } from '../../types'
import { useSessionMutation } from './useSessionMutation'

export const useLogin = (onSuccess?: (account: Account) => void) =>
  useSessionMutation((input: LoginInput) => AuthService.create().login(input), onSuccess)
