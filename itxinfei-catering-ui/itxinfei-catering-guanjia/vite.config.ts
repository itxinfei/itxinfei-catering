/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-catering
 * 描述：itxinfei-catering-guanjia Vite 8 构建配置（Vue 2 vue-cli 3 迁移至 Vue 3 + Vite）
 */
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        // 旧 vue-cli 的 style-resources-loader 曾自动注入全部 scss 的变量与 mixin，
        // Vite 下用 additionalData 等价补齐；_variables/_mixins 自身跳过防自引用循环
        additionalData: (source: string, filename: string) => {
          if (/[\\/]_variables\.scss$|[\\/]_mixins\.scss$/.test(filename)) {
            return source
          }
          return `@use "@/styles/_variables.scss" as *;\n@use "@/styles/_mixins.scss" as *;\n${source}`
        }
      }
    }
  },
  server: {
    port: 8080,
    open: true
  }
})
