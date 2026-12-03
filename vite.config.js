import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// GitHub Pages 部署：仓库名必须与 base 一致
export default defineConfig({
  base: '/smart-chef/',
  plugins: [vue()],
})
