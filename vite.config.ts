import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'node:path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const { VITE_PUBLIC_PATH } = loadEnv(mode, process.cwd(), '')
  return {
    // 开发或打包构建时用到的公共基础路径
    base: '/',
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'),
        '@@': resolve(__dirname, 'src/common'),
      },
    },
    // 构建配置
    build: {
      // 自定义底层的 Rollup 打包配置
      sourcemap: true, // 生成单独的 sourcemap 文件

      // rollupOptions: {
      //   output: {
      //     /**
      //      * @name 分块策略
      //      * @description 1. 注意这些包名必须存在，否则打包会报错
      //      * @description 2. 如果你不想自定义 chunk 分割策略，可以直接移除这段配置
      //      */
      //     manualChunks: {
      //       vue: ['vue', 'vue-router', 'pinia'],
      //       element: ['element-plus'],
      //     },
      //   },
      // },
      // // 是否开启 gzip 压缩大小报告，禁用时能略微提高构建性能
      // reportCompressedSize: false,
      // // 单个 chunk 文件的大小超过 2048kB 时发出警告
      // chunkSizeWarningLimit: 2048,
    },
    plugins: [vue()],
  }
})
