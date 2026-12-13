import type { CountryCode } from 'libphonenumber-js/max'
import type { Grower, Oil, So2, Wine, WineExtra } from '../types'

export interface SearchResults {
  wines: Wine[]
  oils: Oil[]
  growers: Grower[]
}

export interface OilLabResult {
  measure: string
  value: string
  reference: string
}

export interface NavMatch {
  paths?: string[]
  prefixes?: string[]
}

export interface TextSegment {
  text: string
  italic: boolean
}

export interface WineFilterInput {
  query: string
  regions: string[]
  grapes: string[]
  priceFrom: string
  priceTo: string
  so2: So2
  extras: WineExtra[]
}

export interface TurnstileOptions {
  sitekey: string
  size: 'normal' | 'compact' | 'flexible'
  theme: 'light' | 'dark' | 'auto'
  callback: (token: string) => void
  'expired-callback': () => void
  'error-callback': () => void
}

export interface Turnstile {
  render: (container: HTMLElement, options: TurnstileOptions) => string
  reset: (widgetId: string) => void
  remove: (widgetId: string) => void
}

export type AuthError = 'google' | 'google_password'

export interface PhoneCountry {
  code: CountryCode
  dialCode: string
  name: string
  flag: string
}

export type PopoverPlacement = 'above' | 'below'

export interface PhoneInput {
  previous: string
  value: string
  caret: number
  forward: boolean
}

export interface PhoneEdit {
  country: CountryCode
  value: string
  caret: number
}

export type PhoneRead = { country: CountryCode; digits: string } | { country: CountryCode; typed: string }
