import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'path'

// `vite preview` is an SPA server: it answers /programs, /blog/x … with the
// homepage's HTML, so React hydrates the wrong markup and every preview shows
// a hydration error production never has. Serve each route's own prerendered
// file (and 404.html for unknown routes), the way Vercel does.
const prerenderedRoutes = () => ({
  name: 'prerendered-routes',
  configurePreviewServer(server) {
    const dist = path.resolve(server.config.root, server.config.build.outDir)
    server.middlewares.use((req, _res, next) => {
      const [pathname, query] = req.url.split('?')
      if (pathname !== '/' && !path.extname(pathname)) {
        const route = pathname.replace(/\/$/, '')
        const file = fs.existsSync(path.join(dist, route, 'index.html')) ? `${route}/index.html` : '/404.html'
        req.url = query ? `${file}?${query}` : file
      }
      next()
    })
  },
})

export default defineConfig({
  plugins: [react(), tailwindcss(), prerenderedRoutes()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        // Split the heavy, rarely-changing vendors into their own long-cached
        // chunks instead of one 756 KB entry bundle. framer-motion is the
        // biggest single dependency, so it gets its own chunk.
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (id.includes('/three/')) return 'three'
          if (id.includes('framer-motion') || id.includes('/motion-')) return 'framer-motion'
          if (id.includes('react-router') || id.includes('/@remix-run/')) return 'router'
          if (id.includes('/react/') || id.includes('/react-dom/') || id.includes('/scheduler/')) return 'react-vendor'
        },
      },
    },
  },
})
