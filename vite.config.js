import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 3000,
    open: true,
    proxy: {
      // 将 /api 请求代理到你的云函数
      '/api': {
        target: 'https://1419866445-kibp0xei1r.ap-guangzhou.tencentscf.com/',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})