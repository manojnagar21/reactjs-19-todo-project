import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  preview: {
    allowedHosts: [
      'reactjs-19-todo-project-4.onrender.com',
      '.onrender.com' // Optional: This allows any subdomain on Render
    ]
  }
})
