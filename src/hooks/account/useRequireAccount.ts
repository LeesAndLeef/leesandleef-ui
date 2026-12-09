import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { LOGIN_ROUTE } from '../../routes'
import { useReturnTo } from '../../state/useReturnTo'
import { useAccount } from './useAccount'

export function useRequireAccount(redirect = true) {
  const query = useAccount()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const setReturnTo = useReturnTo((state) => state.set)
  const loggedOut = redirect && query.data === null

  useEffect(() => {
    if (!loggedOut) return
    setReturnTo(pathname)
    navigate(LOGIN_ROUTE, { replace: true })
  }, [loggedOut, pathname, navigate, setReturnTo])

  return query
}
