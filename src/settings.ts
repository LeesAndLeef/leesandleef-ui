import { DEFAULT_SETTINGS } from './constants'
import type { AppConfig } from './types'

export const settings: AppConfig = { ...DEFAULT_SETTINGS, ...__APP_CONFIG__ }
