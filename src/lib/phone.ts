import {
  AsYouType,
  type CountryCode,
  getCountries,
  getCountryCallingCode,
  getExampleNumber,
  isValidPhoneNumber,
  parsePhoneNumberFromString,
  validatePhoneNumberLength,
} from 'libphonenumber-js/max'
import examples from 'libphonenumber-js/mobile/examples'
import { PHONE_SIGNIFICANT_CHAR, REGIONAL_INDICATOR_OFFSET } from './constants'
import type { PhoneCountry, PhoneEdit, PhoneInput, PhoneRead } from './types'

export const countryFlag = (country: string) =>
  String.fromCodePoint(...[...country].map((letter) => letter.charCodeAt(0) + REGIONAL_INDICATOR_OFFSET))

export function phoneCountries(locale: string): PhoneCountry[] {
  const names = new Intl.DisplayNames([locale], { type: 'region' })
  return getCountries()
    .map((code) => ({
      code,
      dialCode: getCountryCallingCode(code),
      name: names.of(code) ?? code,
      flag: countryFlag(code),
    }))
    .sort((a, b) => a.name.localeCompare(b.name, locale))
}

export function matchesCountry(country: PhoneCountry, query: string) {
  const search = query.trim().toLowerCase().replace(/^\+/, '')
  return !search || country.name.toLowerCase().includes(search) || country.dialCode.startsWith(search)
}

const dialPrefix = (country: CountryCode) => `+${getCountryCallingCode(country)}`

const withDialCode = (country: CountryCode, national: string) => `${dialPrefix(country)} ${national}`

const afterDialCode = (country: CountryCode, international: string) =>
  international.slice(dialPrefix(country).length).trim()

function formatAfterDialCode(country: CountryCode, digits: string) {
  if (!digits) return ''
  return afterDialCode(country, new AsYouType().input(`${dialPrefix(country)}${digits}`))
}

function nationalDigits(country: CountryCode, text: string) {
  const formatter = new AsYouType(country)
  formatter.input(text)
  return formatter.getNumber()?.nationalNumber ?? ''
}

export function splitPhone(value: string, fallback: CountryCode) {
  const parsed = value ? parsePhoneNumberFromString(value, fallback) : undefined
  return parsed?.country
    ? { country: parsed.country, national: formatAfterDialCode(parsed.country, parsed.nationalNumber) }
    : { country: fallback, national: value }
}

export function normalizePhone(value: string | null, fallback: CountryCode) {
  if (!value) return ''
  const parsed = parsePhoneNumberFromString(value, fallback)
  return parsed?.isPossible() ? parsed.formatInternational() : value
}

export function joinPhone(country: CountryCode, national: string) {
  const number = national.trim()
  if (!number) return ''
  const international = number.startsWith('+') ? number : withDialCode(country, number)
  return parsePhoneNumberFromString(international)?.formatInternational() ?? international
}

export const formatPhoneInput = (country: CountryCode, national: string) =>
  formatAfterDialCode(country, nationalDigits(country, national))

export function examplePhone(country: CountryCode) {
  const example = getExampleNumber(country, examples)
  return example ? afterDialCode(country, example.formatInternational()) : ''
}

const isSignificant = (char: string) => PHONE_SIGNIFICANT_CHAR.test(char)

const significantCount = (text: string) => [...text].filter(isSignificant).length

function significantIndex(text: string, nth: number) {
  let seen = 0
  return [...text].findIndex((char) => isSignificant(char) && ++seen === nth)
}

function withoutSignificant(text: string, nth: number) {
  const index = significantIndex(text, nth)
  return index < 0 ? text : text.slice(0, index) + text.slice(index + 1)
}

function caretAfter(text: string, count: number) {
  if (count === 0) return 0
  const index = significantIndex(text, count)
  return index < 0 ? text.length : index + 1
}

function exceedsCountry(country: CountryCode, previous: string, next: string) {
  if (next.length <= previous.length) return false
  if (validatePhoneNumberLength(withDialCode(country, next)) === 'TOO_LONG') return true
  return isValidPhoneNumber(withDialCode(country, previous)) && !isValidPhoneNumber(withDialCode(country, next))
}

function readPhone(country: CountryCode, text: string): PhoneRead {
  if (!text.trim().startsWith('+')) return { country, digits: nationalDigits(country, text) }
  const formatter = new AsYouType()
  const typed = formatter.input(text)
  const detected = formatter.getCountry()
  return detected ? { country: detected, digits: formatter.getNumber()?.nationalNumber ?? '' } : { country, typed }
}

export function editPhone(country: CountryCode, { previous, value, caret, forward }: PhoneInput): PhoneEdit {
  let text = value
  let before = significantCount(value.slice(0, caret))
  const removedFormattingOnly = value.length < previous.length && significantCount(value) === significantCount(previous)
  if (removedFormattingOnly && forward) text = withoutSignificant(value, before + 1)
  else if (removedFormattingOnly && before > 0) {
    text = withoutSignificant(value, before)
    before -= 1
  }
  const read = readPhone(country, text)
  if ('typed' in read) return { country, value: read.typed, caret: caretAfter(read.typed, before) }
  if (read.country === country && exceedsCountry(country, nationalDigits(country, previous), read.digits))
    return { country, value: previous, caret: caretAfter(previous, Math.max(0, before - 1)) }
  const formatted = formatAfterDialCode(read.country, read.digits)
  const dropped = significantCount(text) - read.digits.length
  return { country: read.country, value: formatted, caret: caretAfter(formatted, Math.max(0, before - dropped)) }
}
