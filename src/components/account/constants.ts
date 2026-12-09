import { z } from 'zod'
import {
  EMAIL_SCHEMA,
  NAME_PATTERN,
  NAME_PATTERN_MESSAGE,
  PERSON_NAME_SCHEMA,
  PHONE_SCHEMA,
  REQUIRED_MESSAGE,
} from '../../constants'
import { maxLengthMessage } from '../../lib/forms'
import type { OrderStatus, SaveState } from '../../types'
import type { AccountSection, PasswordRule } from './types'

export const PASSWORD_MIN_LENGTH = 8

export const PASSWORD_MAX_LENGTH = 50

const POSTCODE_PATTERN = /^[\p{L}\d -]{3,10}$/u

export const PASSWORD_RULES: readonly PasswordRule[] = [
  {
    label: `${PASSWORD_MIN_LENGTH}–${PASSWORD_MAX_LENGTH} characters`,
    message: `Use ${PASSWORD_MIN_LENGTH} to ${PASSWORD_MAX_LENGTH} characters.`,
    pattern: new RegExp(`^.{${PASSWORD_MIN_LENGTH},${PASSWORD_MAX_LENGTH}}$`, 'u'),
  },
  { label: 'A lowercase letter', message: 'Add a lowercase letter.', pattern: /\p{Ll}/u },
  { label: 'An uppercase letter', message: 'Add an uppercase letter.', pattern: /\p{Lu}/u },
  { label: 'A number', message: 'Add a number.', pattern: /\d/ },
  { label: 'A special character', message: 'Add a special character.', pattern: /[^\p{L}\d\s]/u },
  { label: 'No spaces', message: 'Remove the spaces.', pattern: /^\S*$/ },
]

const PASSWORD = PASSWORD_RULES.reduce((schema, rule) => schema.regex(rule.pattern, rule.message), z.string())

export const LOGIN_SCHEMA = z.object({
  email: EMAIL_SCHEMA,
  password: z.string().min(1, 'Enter your password.').pipe(PASSWORD),
})

export const SIGNUP_SCHEMA = z.object({
  firstName: PERSON_NAME_SCHEMA,
  lastName: PERSON_NAME_SCHEMA,
  email: EMAIL_SCHEMA,
  password: PASSWORD,
  news: z.boolean(),
})

export const DETAILS_SCHEMA = z.object({
  firstName: PERSON_NAME_SCHEMA,
  lastName: PERSON_NAME_SCHEMA,
  phone: PHONE_SCHEMA,
})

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

export const LOGIN_FIELDS = LOGIN_SCHEMA.keyof().options

export const SIGNUP_FIELDS = SIGNUP_SCHEMA.keyof().options

export const DETAILS_FIELDS = DETAILS_SCHEMA.keyof().options

export const ADDRESS_FIELDS = ADDRESS_SCHEMA.keyof().options

export const ADDRESS_ISSUE_PREFIX = 'address.'

export const LOGIN_PERKS = [
  'Check out in a few clicks',
  'See every order and reorder favourites',
  'Keep your delivery address on file',
] as const

export const SIGNUP_PERKS = [
  'Faster checkout with your saved address',
  'Order history and one-click reorder',
  'Early access to releases if you join the Club',
] as const

export const SAVE_STATUS_LABELS: Record<SaveState, string> = {
  dirty: 'Unsaved changes',
  saved: 'Saved ✓',
  clean: 'Up to date',
}

export const ACCOUNT_SECTIONS: readonly AccountSection[] = [
  { id: 'details', label: 'Your details' },
  { id: 'address', label: 'Delivery address' },
  { id: 'orders', label: 'Orders' },
]

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending_payment: 'Awaiting payment',
  awaiting_transfer: 'Awaiting transfer',
  paid: 'Paid',
  shipped: 'Shipped',
  cancelled: 'Cancelled',
}

export const ORDER_THUMB_LIMIT = 4
