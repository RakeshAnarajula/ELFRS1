// vite.config.js

import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  // Generate robots.txt: block all crawlers on dev, allow on prod
  const isNoIndex = env.VITE_ROBOTS_META && env.VITE_ROBOTS_META.includes('noindex')
  const robotsTxtPlugin = {
    name: 'generate-robots-txt',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: isNoIndex
          ? 'User-agent: *\nDisallow: /\n'
          : 'User-agent: *\nAllow: /\n',
      })
    },
  }

  return {
    plugins: [react(), robotsTxtPlugin],

    css: {
      preprocessorOptions: {
        scss: {
          silenceDeprecations: ['legacy-js-api'],
        },
      },
    },

    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-router-dom',
        'axios',
      ],
      esbuildOptions: {
        define: {
          global: 'globalThis',
        },
      },
    },

    build: {
      minify: 'esbuild',

      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': [
              'react',
              'react-dom',
              'react-router-dom',
            ],
            'three-vendor': ['three'],
            'motion-vendor': ['framer-motion', 'gsap'],
            'http-client': ['axios'],
          },
        },
      },

      chunkSizeWarningLimit: 600,
      reportCompressedSize: false,
      target: 'esnext',
      cssCodeSplit: true,
      outDir: 'dist',
      emptyOutDir: true,
    },

    server: {
      host: '0.0.0.0',
      port: 4015,
      cors: true,
      strictPort: true,
      allowedHosts: ['frsv2.el91.com'],
      headers: {
        'Content-Security-Policy': "frame-ancestors 'self'",
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0',
        'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
      },
    },

    preview: {
      host: '0.0.0.0',
      port: 4015,
      allowedHosts: ['frsv2.el91.com'],
      headers: {
        'Content-Security-Policy': "frame-ancestors 'self'",
        'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
      },
    },

    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },

      dedupe: ['react', 'react-dom'],
    },
  }
})
