import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' để bản build chạy được ở bất kỳ thư mục nào trên máy chủ tĩnh
export default defineConfig({
  base: './',
  plugins: [react()],
})
