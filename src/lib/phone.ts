import {
  AsYouType,
  type CountryCode,
  getCountries,
  getCountryCallingCode,
  getExampleNumber,
  parsePhoneNumberFromString,
} from 'libphonenumber-js'
import examples from 'libphonenumber-js/mobile/examples'
import { PHONE_SIGNIFICANT_CHAR, REGIONAL_INDICATOR_OFFSET } from './constants'
import type { PhoneCountry, PhoneEdit, PhoneInput } from './types'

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

export function splitPhone(value: string, fallback: CountryCode) {
  const parsed = value ? parsePhoneNumberFromString(value, fallback) : undefined
  return parsed?.country
    ? { country: parsed.country, national: parsed.formatNational() }
    : { country: fallback, national: value }
}

export function joinPhone(country: CountryCode, national: string) {
  const number = national.trim()
  if (!number) return ''
  return (
    parsePhoneNumberFromString(number, country)?.formatInternational() ?? `+${getCountryCallingCode(country)} ${number}`
  )
}

export const formatPhoneInput = (country: CountryCode, value: string) => new AsYouType(country).input(value)

export const examplePhone = (country: CountryCode) => getExampleNumber(country, examples)?.formatNational() ?? ''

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

export function editPhone(country: CountryCode, { previous, value, caret, forward }: PhoneInput): PhoneEdit {
  let text = value
  let before = significantCount(value.slice(0, caret))
  const removedFormattingOnly = value.length < previous.length && significantCount(value) === significantCount(previous)
  if (removedFormattingOnly && forward) text = withoutSignificant(value, before + 1)
  else if (removedFormattingOnly && before > 0) {
    text = withoutSignificant(value, before)
    before -= 1
  }
  const formatter = new AsYouType(country)
  const formatted = formatter.input(text)
  return { country: formatter.getCountry() ?? country, value: formatted, caret: caretAfter(formatted, before) }
}
