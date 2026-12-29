import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// plugin-react 6.x only matches the exact id "/@react-refresh". On an HMR
// update Vite requests it with a cache-busting query ("/@react-refresh?t=...").
// That id misses the plugin, falls through to the SPA fallback, and the module
// receives index.html instead of the refresh runtime — which surfaces in the
// browser as "RefreshRuntime.register is not a function".
function reactRefreshQueryFix() {
  const normalize = (url) =>
    url.startsWith('/@react-refresh?') ? '/@react-refresh' : url

  return {
    name: 'react-refresh-query-fix',
    enforce: 'pre',
    resolveId(id) {
      return id.startsWith('/@react-refresh?') ? '/@react-refresh' : null
    },
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url) req.url = normalize(req.url)
        next()
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url) req.url = normalize(req.url)
        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [reactRefreshQueryFix(), react()],
  server: { port: 5280, strictPort: true },
  build: { manifest: true },
})
