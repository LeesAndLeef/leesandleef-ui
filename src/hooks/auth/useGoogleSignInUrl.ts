import { AuthService } from '../../services/auth/AuthService'
import { useReturnPath } from '../useReturnPath'

export function useGoogleSignInUrl() {
  return AuthService.create().googleSignInUrl(useReturnPath())
}
