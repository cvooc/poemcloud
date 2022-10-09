import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
// svelte预处理器. 当前支持的开箱即用语言包括 Sass、Stylus、Less、CoffeeScript、TypeScript、Pug、PostCSS、Babel。
import sveltePreprocess from 'svelte-preprocess'
// gzip压缩
import viteCompression from 'vite-plugin-compression'
// 输出为单html文件
import { viteSingleFile } from 'vite-plugin-singlefile'
export default defineConfig({
  plugins: [
    svelte({ preprocess: sveltePreprocess() }),
    viteSingleFile({
      useRecommendedBuildConfig: true, // 默认为true. 该插件将自动调整您的 vite 配置，以允许将资产组合到一个文件中。
      removeViteModuleLoader: true // 默认为false. Vite 在你的构建中包含一个函数来加载其他包。由于我们内联所有包，您可以使用此选项从最终构建中删除包加载功能
    }),
    viteCompression({
      verbose: true, // 是否在控制台输出压缩结果
      disable: false, // 不禁用压缩
      deleteOriginFile: true, // 压缩后是否删除原文件
      threshold: 10, // 压缩前最小文件大小
      algorithm: 'gzip', // 压缩算法
      ext: '.gz' // 文件类型
    })
  ]
})
