declare const __APP_CONFIG__: Partial<import('./types').AppConfig>

interface Window {
  turnstile?: import('./lib/types').Turnstile
}
