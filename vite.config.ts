import { existsSync, readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

type Config = {
  apiUrl?: string
  assetsUrl?: string
  stripePublishableKey?: string
  turnstileSiteKey?: string
  apiProxyTarget?: string
  devAllowedHosts?: string[]
}

const CONFIG_FILE = 'secrets/config.json'

const readConfig = (): Config => (existsSync(CONFIG_FILE) ? JSON.parse(readFileSync(CONFIG_FILE, 'utf8')) : {})

export default defineConfig(() => {
  const config = readConfig()
  const { apiUrl, assetsUrl, stripePublishableKey, turnstileSiteKey } = config
  const apiProxyTarget = config.apiProxyTarget || 'http://localhost:3000'
  return {
    plugins: [react()],
    define: { __APP_CONFIG__: JSON.stringify({ apiUrl, assetsUrl, stripePublishableKey, turnstileSiteKey }) },
    server: {
      host: '127.0.0.1',
      allowedHosts: config.devAllowedHosts ?? [],
      proxy: { '/api': apiProxyTarget, '/assets': apiProxyTarget },
    },
  }
})
