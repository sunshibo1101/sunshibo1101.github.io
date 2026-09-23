import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// 使用相对路径，构建后的文件可直接部署到 GitHub Pages 子路径。
export default defineConfig({
  base: './',
  plugins: [vue()],
})
