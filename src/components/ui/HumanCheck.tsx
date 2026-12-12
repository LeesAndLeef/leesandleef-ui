import type { Ref } from 'react'
import { TURNSTILE_SITE_KEY } from '../../constants'

export function HumanCheck({ ref }: { ref: Ref<HTMLDivElement> }) {
  if (!TURNSTILE_SITE_KEY) return null
  return <div ref={ref} />
}
