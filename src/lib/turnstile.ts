import { TURNSTILE_MIN_FLEXIBLE_WIDTH, TURNSTILE_SCRIPT_URL } from './constants'
import type { Turnstile } from './types'

let loading: Promise<Turnstile> | null = null

function injectScript() {
  return new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = TURNSTILE_SCRIPT_URL
    script.async = true
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('Turnstile did not load')))
    script.onerror = () => {
      script.remove()
      reject(new Error('Turnstile did not load'))
    }
    document.head.append(script)
  })
}

export function loadTurnstile() {
  loading ??= injectScript().catch((error: unknown) => {
    loading = null
    throw error
  })
  return loading
}

const sizeFor = (container: HTMLElement) =>
  container.clientWidth < TURNSTILE_MIN_FLEXIBLE_WIDTH ? 'compact' : 'flexible'

export function renderTurnstile(
  turnstile: Turnstile,
  container: HTMLElement,
  sitekey: string,
  onToken: (token: string | null) => void,
) {
  return turnstile.render(container, {
    sitekey,
    size: sizeFor(container),
    theme: 'light',
    callback: onToken,
    'expired-callback': () => onToken(null),
    'error-callback': () => onToken(null),
  })
}
