import { useNavigate } from 'react-router-dom'
import { useReturnTo } from '../state/useReturnTo'
import { useReturnPath } from './useReturnPath'

export function useReturnAfterLogin() {
  const navigate = useNavigate()
  const path = useReturnPath()
  const clear = useReturnTo((state) => state.clear)
  return () => {
    clear()
    navigate(path, { replace: true })
  }
}
