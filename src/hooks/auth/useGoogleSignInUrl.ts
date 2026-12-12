import { ACCOUNT_ROUTE } from '../../routes'
import { AuthService } from '../../services/auth/AuthService'
import { useReturnTo } from '../../state/useReturnTo'

export function useGoogleSignInUrl() {
  const returnTo = useReturnTo((state) => state.path)
  return AuthService.create().googleSignInUrl(returnTo ?? ACCOUNT_ROUTE)
}
