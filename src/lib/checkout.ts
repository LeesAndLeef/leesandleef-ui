import type { Account } from '../types'

export const detailsFromAccount = (account: Account | null | undefined) => ({
  first: account?.firstName ?? '',
  last: account?.lastName ?? '',
  email: account?.email ?? '',
  phone: account?.phone ?? '',
  age: false,
  news: false,
})

export function addressFromAccount(account: Account | null | undefined, countries: string[]) {
  const saved = account?.address
  return {
    street: saved?.street ?? '',
    postcode: saved?.postcode ?? '',
    city: saved?.city ?? '',
    country: saved && countries.includes(saved.country) ? saved.country : countries[0],
    door: saved?.door ?? '',
  }
}
