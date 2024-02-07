import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
// 输出为单html文件
import { viteSingleFile } from 'vite-plugin-singlefile'
// gzip压缩
import { compression } from 'vite-plugin-compression2'

export default defineConfig({
  plugins: [
    vue(),
    viteSingleFile({
      useRecommendedBuildConfig: true, // 默认为true. 该插件将自动调整您的 vite 配置，以允许将资产组合到一个文件中。
      removeViteModuleLoader: true // 默认为false. Vite 在你的构建中包含一个函数来加载其他包。由于我们内联所有包，您可以使用此选项从最终构建中删除包加载功能
    }),
    compression({
      algorithm: 'gzip', // 压缩算法
      exclude: [/\.(br)$/, /\.(gz)$/], // 排除符合任何这些条件的所有资产
      deleteOriginalAssets: false, // 压缩后是否删除原文件
      threshold: 10, // 压缩前最小文件大小
      skipIfLargerOrEqual: true, // 如果结果大于或等于原文件是否跳过压缩
      filename: '[path][base].gz' // 压缩后文件名
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
