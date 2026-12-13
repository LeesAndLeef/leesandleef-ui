import type { CountryCode } from 'libphonenumber-js/max'
import { type KeyboardEvent, useEffect, useId, useMemo, useRef, useState } from 'react'
import { matchesCountry } from '../lib/phone'
import { popoverPlacement } from '../lib/popover'
import type { PhoneCountry, PopoverPlacement } from '../lib/types'
import { COUNTRY_POPOVER_HEIGHT } from './constants'

export function useCountryPicker(
  countries: readonly PhoneCountry[],
  selected: CountryCode,
  onSelect: (country: CountryCode) => void,
) {
  const listId = useId()
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [placement, setPlacement] = useState<PopoverPlacement>('below')
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const results = useMemo(() => countries.filter((country) => matchesCountry(country, query)), [countries, query])
  const optionId = (code: CountryCode) => `${listId}-${code}`
  const activeCountry = results[active]

  useEffect(() => {
    if (!open) return
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [open])

  useEffect(() => {
    if (!open) return
    window.addEventListener('scroll', place, { passive: true })
    window.addEventListener('resize', place)
    return () => {
      window.removeEventListener('scroll', place)
      window.removeEventListener('resize', place)
    }
  }, [open])

  useEffect(() => {
    if (open && activeCountry)
      document.getElementById(`${listId}-${activeCountry.code}`)?.scrollIntoView({ block: 'nearest' })
  }, [open, activeCountry, listId])

  function place() {
    const anchor = button.current?.getBoundingClientRect()
    if (anchor) setPlacement(popoverPlacement(anchor, COUNTRY_POPOVER_HEIGHT, window.innerHeight))
  }

  function toggle() {
    place()
    setQuery('')
    setActive(
      Math.max(
        0,
        countries.findIndex((country) => country.code === selected),
      ),
    )
    setOpen((isOpen) => !isOpen)
  }

  function search(value: string) {
    setQuery(value)
    setActive(0)
  }

  function choose(country: PhoneCountry) {
    onSelect(country.code)
    setOpen(false)
    button.current?.focus()
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const last = results.length - 1
    const moves: Record<string, number> = {
      ArrowDown: Math.min(active + 1, last),
      ArrowUp: Math.max(active - 1, 0),
      Home: 0,
      End: last,
    }
    if (event.key in moves) {
      event.preventDefault()
      setActive(moves[event.key])
    } else if (event.key === 'Enter') {
      event.preventDefault()
      if (activeCountry) choose(activeCountry)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      setOpen(false)
      button.current?.focus()
    } else if (event.key === 'Tab') {
      setOpen(false)
    }
  }

  return {
    root,
    button,
    listId,
    open,
    placement,
    query,
    results,
    active,
    activeCountry,
    optionId,
    toggle,
    search,
    choose,
    setActive,
    onKeyDown,
  }
}
