import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  css: {
    postcss: './postcss.config.cjs', // postcss 설정 파일 경로
  plugins: [react()],
}})
