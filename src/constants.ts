import type { CountryCode } from 'libphonenumber-js'
import { z } from 'zod'
import { maxLengthMessage } from './lib/forms'
import type { Freq, OilSize, WineFilterType } from './types'

export const DEFAULT_CURRENCY = 'EUR'
export const DEFAULT_LOCALE = 'en-IE'

export const FREE_SHIPPING_FROM = 120
export const MIX_SIX = 6

export const MIX_DISCOUNT_RATE = 0.1

export const DEFAULT_WINE_VOLUME = '750 ml'

export const WINE_TYPES: WineFilterType[] = ['Red', 'White', 'Orange', 'Rosé', 'Sparkling']

export const OIL_SIZES = [
  { id: '250', label: '250 ml', name: '250 ml tin', hint: 'gift size' },
  { id: '500', label: '500 ml', name: '500 ml tin', hint: 'most chosen' },
  { id: '3000', label: '3 L', name: '3 L tin', hint: 'best value' },
] as const

export const DEFAULT_OIL_SIZE: OilSize = '500'

export const FREQ_LABEL: Record<Freq, string> = { season: 'per season', month: 'per month' }

export const ASSETS_BASE_URL = import.meta.env.VITE_ASSETS_URL ?? ''

export const STRIPE_PUBLISHABLE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY ?? ''

export const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY ?? ''

export const STRIPE_MIN_AMOUNT_CENTS = 50

export const QUERY_KEYS = {
  SITE: ['site'],
  WINES: ['wines'],
  OILS: ['oils'],
  CLUB_PLANS: ['club-plans'],
  GROWERS: ['growers'],
  ARTICLES: ['articles'],
  SEARCH: ['search'],
  QUIZ: ['quiz'],
  CART: ['cart'],
  SHIPPING_OPTIONS: ['cart', 'shipping-options'],
  ACCOUNT: ['account'],
  AUTH_PROVIDERS: ['auth', 'providers'],
  ORDERS: ['orders'],
} as const

export const DEFAULT_PHONE_COUNTRY: CountryCode = 'HR'

export const RETURN_TO_PARAM = 'returnTo'

export const AUTH_ERROR_PARAM = 'authError'

export const REQUIRED_MESSAGE = 'This field is required.'

export const NAME_MAX_LENGTH = 50

export const NAME_PATTERN = /^\p{L}[\p{L}\p{M}' ’.-]*$/u

export const NAME_PATTERN_MESSAGE = 'Use letters, spaces, hyphens and apostrophes only.'

const POSTCODE_PATTERN = /^[\p{L}\d -]{3,10}$/u
const PHONE_PATTERN = /^\+?[\d ()-]{6,20}$/

export const EMAIL_SCHEMA = z
  .string()
  .trim()
  .min(1, 'Enter your email address.')
  .max(254, maxLengthMessage(254))
  .pipe(z.email('Enter a valid email address.'))

export const PERSON_NAME_SCHEMA = z
  .string()
  .trim()
  .min(1, REQUIRED_MESSAGE)
  .max(NAME_MAX_LENGTH, maxLengthMessage(NAME_MAX_LENGTH))
  .regex(NAME_PATTERN, NAME_PATTERN_MESSAGE)

export const PHONE_SCHEMA = z
  .string()
  .trim()
  .refine(
    (phone) => phone === '' || PHONE_PATTERN.test(phone),
    'Use 6 to 20 digits, spaces or dashes, with an optional + first.',
  )

export const FORM_MODE = 'onTouched'

export const ADDRESS_SCHEMA = z.object({
  street: z.string().trim().min(1, REQUIRED_MESSAGE).max(200, maxLengthMessage(200)),
  postcode: z
    .string()
    .trim()
    .min(1, REQUIRED_MESSAGE)
    .regex(POSTCODE_PATTERN, 'Use 3 to 10 letters, digits, spaces or dashes.'),
  city: z
    .string()
    .trim()
    .min(1, REQUIRED_MESSAGE)
    .max(85, maxLengthMessage(85))
    .regex(NAME_PATTERN, NAME_PATTERN_MESSAGE),
  country: z.string().min(1, REQUIRED_MESSAGE),
  door: z.string().trim().max(200, maxLengthMessage(200)),
})

export const PICKUP_ADDRESS_SCHEMA = z.object({
  street: z.string(),
  postcode: z.string(),
  city: z.string(),
  country: z.string(),
  door: z.string(),
})
