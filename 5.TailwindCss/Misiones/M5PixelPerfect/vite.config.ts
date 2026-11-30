import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
// tailwind v4 va como plugin de vite y no necesita tailwind.config.js
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
