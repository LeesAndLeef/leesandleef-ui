import { isPossiblePhoneNumber } from 'libphonenumber-js/max'
import { z } from 'zod'

export const HUMAN_CHECK_LOAD_ERROR =
  'The check that you’re a person didn’t load. Check your connection, or allow challenges.cloudflare.com in your ad blocker, then try again.'

export const PHONE_SCHEMA = z
  .string()
  .trim()
  .refine((phone) => phone === '' || isPossiblePhoneNumber(phone), 'Enter the full number for the country you picked.')
