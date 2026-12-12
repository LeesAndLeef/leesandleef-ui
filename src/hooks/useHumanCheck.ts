import { useEffect, useRef, useState } from 'react'
import { TURNSTILE_SITE_KEY } from '../constants'
import { loadTurnstile, renderTurnstile } from '../lib/turnstile'

export function useHumanCheck() {
  const container = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | null>(null)
  const [token, setToken] = useState<string | null>(null)

  useEffect(() => {
    const element = container.current
    if (!TURNSTILE_SITE_KEY || !element) return
    let unmounted = false
    let renderedId: string | null = null
    loadTurnstile()
      .then((turnstile) => {
        if (unmounted) return
        renderedId = renderTurnstile(turnstile, element, TURNSTILE_SITE_KEY, setToken)
        widgetId.current = renderedId
      })
      .catch(() => undefined)
    return () => {
      unmounted = true
      if (renderedId) window.turnstile?.remove(renderedId)
      widgetId.current = null
    }
  }, [])

  function takeToken() {
    if (!token) return undefined
    setToken(null)
    if (widgetId.current) window.turnstile?.reset(widgetId.current)
    return token
  }

  return { container, passed: !TURNSTILE_SITE_KEY || token !== null, takeToken }
}
