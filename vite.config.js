import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import "tailwindcss";
import postcss from 'postcss';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react() ,
    tailwindcss(),
    tailwindcss/postcss(),
  ],
})
