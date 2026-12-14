import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Rutas relativas: la app funciona en cualquier carpeta, también en
  // https://dam-citm-26.github.io/groovd/ (con HashRouter, las pantallas van detrás del #)
  base: './',
})