import { QUERY_KEYS } from '../../constants'
import { AuthService } from '../../services/auth/AuthService'
import { useGetData } from '../useGetData'

export const useAuthProviders = () =>
  useGetData(QUERY_KEYS.AUTH_PROVIDERS, (signal) => AuthService.create().getProviders(signal), {
    staleTime: Number.POSITIVE_INFINITY,
    retry: false,
  })
