import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  safelist: [
    'border-red-500', 'border-rose-500', 'border-yellow-500',
    'border-blue-500', 'border-green-500', 'border-purple-500',
    'border-orange-500', 'border-amber-500', 'border-cyan-500',
    'border-blue-500', 'border-green-500', 'border-purple-500',
    'bg-red-100', 'bg-rose-100', 'bg-yellow-100',
    'bg-blue-100', 'bg-green-100', 'bg-purple-100',
    'bg-orange-800', 'bg-amber-100', 'bg-cyan-100',
    'bg-blue-100', 'bg-green-100', 'bg-purple-100',
    'text-red-600', 'text-rose-600', 'text-yellow-600',
    'text-blue-600', 'text-green-600', 'text-purple-600',
    'text-orange-600', 'text-amber-600', 'text-cyan-600',
    'text-blue-600', 'text-green-600', 'text-purple-600',
  ],
  plugins: [
    vue(),
    vueJsx(),
    vueDevTools(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
