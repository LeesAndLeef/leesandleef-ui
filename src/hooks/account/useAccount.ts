import { QUERY_KEYS } from '../../constants'
import { AuthService } from '../../services/auth/AuthService'
import { useGetData } from '../useGetData'

export const useAccount = () => useGetData(QUERY_KEYS.ACCOUNT, (signal) => AuthService.create().getSession(signal))
