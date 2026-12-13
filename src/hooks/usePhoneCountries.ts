import { useMemo } from 'react'
import { DEFAULT_LOCALE } from '../constants'
import { phoneCountries } from '../lib/phone'

export const usePhoneCountries = () => useMemo(() => phoneCountries(DEFAULT_LOCALE), [])
