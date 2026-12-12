import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AUTH_ERROR_PARAM } from '../constants'
import { authErrorMessage } from '../lib/auth'
import { withoutParam } from '../lib/searchParams'

export function useAuthError() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [message] = useState(() => authErrorMessage(searchParams.get(AUTH_ERROR_PARAM)))

  useEffect(() => {
    if (searchParams.has(AUTH_ERROR_PARAM))
      setSearchParams((params) => withoutParam(params, AUTH_ERROR_PARAM), { replace: true })
  }, [searchParams, setSearchParams])

  return message
}
