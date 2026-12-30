import { useEffect, useRef, useState } from 'react'
import { loadTurnstile, renderTurnstile } from '../lib/turnstile'
import { settings } from '../settings'

export function useHumanCheck() {
  const container = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const element = container.current
    if (!settings.turnstileSiteKey || !element) return
    let unmounted = false
    let renderedId: string | null = null
    loadTurnstile()
      .then((turnstile) => {
        if (unmounted) return
        renderedId = renderTurnstile(turnstile, element, settings.turnstileSiteKey, setToken)
        widgetId.current = renderedId
      })
      .catch(() => {
        if (!unmounted) setFailed(true)
      })
    return () => {
      unmounted = true
      if (renderedId) window.turnstile?.remove(renderedId)
      widgetId.current = null
    }
  }, [attempt])

  function takeToken() {
    if (!token) return undefined
    setToken(null)
    if (widgetId.current) window.turnstile?.reset(widgetId.current)
    return token
  }

  function retry() {
    setFailed(false)
    setAttempt((count) => count + 1)
  }

  return { container, passed: !settings.turnstileSiteKey || token !== null, failed, retry, takeToken }
}
