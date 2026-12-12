import { useSearchParams } from 'react-router-dom'
import { RETURN_TO_PARAM } from '../constants'
import { safeReturnPath } from '../lib/returnPath'
import { ACCOUNT_ROUTE } from '../routes'
import { useReturnTo } from '../state/useReturnTo'

export function useReturnPath() {
  const storedPath = useReturnTo((state) => state.path)
  const [searchParams] = useSearchParams()
  return storedPath ?? safeReturnPath(searchParams.get(RETURN_TO_PARAM)) ?? ACCOUNT_ROUTE
}
