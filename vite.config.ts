import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const { API_PROXY_TARGET = 'http://localhost:3000', DEV_ALLOWED_HOSTS = '' } = loadEnv(mode, process.cwd(), '')
  const allowedHosts = DEV_ALLOWED_HOSTS.split(',')
    .map((host) => host.trim())
    .filter(Boolean)
  return {
    plugins: [react()],
    server: {
      allowedHosts,
      proxy: { '/api': API_PROXY_TARGET, '/assets': API_PROXY_TARGET },
    },
  }
})
