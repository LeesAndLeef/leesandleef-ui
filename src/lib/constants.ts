import { COLORS } from '../styles/colors'
import type { LabelCopy, OilLevel, So2, WineFilters, WineType } from '../types'
import type { AuthError } from './types'

export const OIL_BACK_LABEL_TITLE = 'Extra virgin olive oil · Croatia'

export const OIL_SET_BACK_LABEL_NOTE = 'Paper box'

export const OIL_SET_FRONT_LABEL_NOTE = 'Tasting set · 3 tins'

export const OIL_POUR_TONES: Record<OilLevel, string> = {
  Delicate: COLORS.tintGolden,
  Medium: COLORS.oilGold,
  Robust: COLORS.oilGreen,
}

export const WINE_BACK_LABEL_LINES: LabelCopy['lines'] = ['Natural wine · Product of Croatia', 'Unfined · Unfiltered']

export const WINE_BACK_LABEL_NOTE = 'Contains sulphites'

export const WINE_POUR_TONES: Partial<Record<WineType, string>> = {
  White: COLORS.tintWhite,
  Orange: COLORS.tintOrange,
  Sparkling: COLORS.tintGolden,
  Dessert: COLORS.tintDeepAmber,
}

export const VINTAGE_PRE_ORDER_LABEL = 'Pre-order'

export const VINTAGE_LEFT_LABEL = 'left'

export const VINTAGE_YEAR = /\s?\b(?:19|20)\d{2}\b/

export const QUERY_STALE_TIME = 60_000

export const CATALOG_STALE_TIME = 5 * 60_000

export const MAX_QUERY_RETRIES = 2

export const ADDED_ITEMS_LABEL = 'items'

export const MAX_CATALOG_QUERY_LENGTH = 100

export const SO2_FILTERS: Record<So2, Pick<WineFilters, 'maxSo2' | 'so2Added'>> = {
  any: {},
  '10': { maxSo2: 10 },
  zero: { so2Added: false },
}

export const TURNSTILE_MIN_FLEXIBLE_WIDTH = 300

export const TURNSTILE_SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

export const AUTH_ERROR_MESSAGES: Record<AuthError, string> = {
  google: 'Google sign-in didn’t work. Try again, or use your email and password.',
  google_password: 'This email already has an account with a password. Log in with your email and password.',
}

export const REGIONAL_INDICATOR_OFFSET = 0x1f1e6 - 'A'.charCodeAt(0)

export const PHONE_SIGNIFICANT_CHAR = /[\d+]/
