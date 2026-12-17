import { DEFAULT_PHONE_COUNTRY } from '../constants'
import type { Account, AddressValues, PlaceOrderInput, ShipMethod } from '../types'
import { normalizePhone } from './phone'

export const detailsFromAccount = (account: Account) => ({
  first: account.firstName,
  last: account.lastName,
  email: account.email,
  phone: normalizePhone(account.phone, DEFAULT_PHONE_COUNTRY),
  age: false,
  news: false,
})

export function addressFromAccount(account: Account, countries: string[]) {
  const saved = account.address
  return {
    street: saved?.street ?? '',
    postcode: saved?.postcode ?? '',
    city: saved?.city ?? '',
    country: saved && countries.includes(saved.country) ? saved.country : countries[0],
    door: saved?.door ?? '',
  }
}

export const placeOrderInput = (
  { first, last, phone, age, news }: PlaceOrderInput['details'],
  ship: ShipMethod,
  { door, ...address }: AddressValues,
): Omit<PlaceOrderInput, 'pay'> => ({
  details: { first, last, phone: phone || undefined, age, news },
  ship,
  address: ship === 'pick' ? undefined : { ...address, door: door || undefined },
})

export const orderKey = (input: PlaceOrderInput) => JSON.stringify({ ...input, pay: undefined })
