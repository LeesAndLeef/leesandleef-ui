import {
  AsYouType,
  type CountryCode,
  getCountries,
  getCountryCallingCode,
  getExampleNumber,
  parsePhoneNumberFromString,
  validatePhoneNumberLength,
} from 'libphonenumber-js'
import examples from 'libphonenumber-js/mobile/examples'
import { REGIONAL_INDICATOR_OFFSET } from './constants'
import type { PhoneCountry } from './types'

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

const afterDialCode = (country: CountryCode, international: string) =>
  international.slice(dialPrefix(country).length).trim()

export function formatPhone(country: CountryCode, text: string) {
  const digits = text.replace(/\D/g, '')
  const formatter = new AsYouType(country)
  const national = formatter.input(text)
  const number = formatter.getNumber()?.nationalNumber ?? digits
  if (number.length < digits.length) return national
  return number ? afterDialCode(country, new AsYouType().input(`${dialPrefix(country)}${number}`)) : ''
}

export function readPhone(country: CountryCode, text: string) {
  if (!text.trim().startsWith('+')) return { country, national: formatPhone(country, text) }
  const formatter = new AsYouType()
  const typed = formatter.input(text)
  const detected = formatter.getCountry()
  const number = formatter.getNumber()?.nationalNumber ?? ''
  return detected ? { country: detected, national: formatPhone(detected, number) } : { country, national: typed }
}

export const phoneTooLong = (country: CountryCode, national: string) =>
  validatePhoneNumberLength(national, country) === 'TOO_LONG'

export function splitPhone(value: string, fallback: CountryCode) {
  const parsed = value ? parsePhoneNumberFromString(value, fallback) : undefined
  return parsed?.country
    ? { country: parsed.country, national: formatPhone(parsed.country, parsed.nationalNumber) }
    : { country: fallback, national: value }
}

export function joinPhone(country: CountryCode, national: string) {
  const number = national.trim()
  if (!number) return ''
  return parsePhoneNumberFromString(number, country)?.formatInternational() ?? `${dialPrefix(country)} ${number}`
}

export function normalizePhone(value: string | null, fallback: CountryCode) {
  if (!value) return ''
  const parsed = parsePhoneNumberFromString(value, fallback)
  return parsed?.isPossible() ? parsed.formatInternational() : value
}

export function examplePhone(country: CountryCode) {
  const example = getExampleNumber(country, examples)
  return example ? afterDialCode(country, example.formatInternational()) : ''
}
