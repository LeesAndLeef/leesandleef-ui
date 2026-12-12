interface ImportMetaEnv {
  readonly VITE_API_URL?: string
  readonly VITE_ASSETS_URL?: string
  readonly VITE_STRIPE_PUBLISHABLE_KEY?: string
  readonly VITE_TURNSTILE_SITE_KEY?: string
}

interface Window {
  turnstile?: import('./lib/types').Turnstile
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
