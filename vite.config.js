import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// import tailwindcss from '@tailwindcss/vite' // Tailwind desactivado.


// https://vite.dev/config/
export default defineConfig({
  // plugins: [
  //   tailwindcss(),
  //   react()
  // ],


  plugins: [
     react()
   ],
})
