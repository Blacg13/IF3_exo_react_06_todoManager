import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Chemins relatifs : l'appli fonctionne aussi dans un sous-dossier,
  // comme https://blacg13.github.io/IF3_exo_react_06_todoManager/
  base: './',
})
