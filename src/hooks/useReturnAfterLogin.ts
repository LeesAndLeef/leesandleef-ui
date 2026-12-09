import { useNavigate } from 'react-router-dom'
import { ACCOUNT_ROUTE } from '../routes'
import { useReturnTo } from '../state/useReturnTo'

export function useReturnAfterLogin() {
  const navigate = useNavigate()
  const { path, clear } = useReturnTo()
  return () => {
    clear()
    navigate(path ?? ACCOUNT_ROUTE, { replace: true })
  }
}
