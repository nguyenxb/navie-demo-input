import { defineConfig ,loadEnv} from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { NaiveUiResolver } from 'unplugin-vue-components/resolvers'
import compression from 'vite-plugin-compression'
import vueDevTools from 'vite-plugin-vue-devtools'

export default defineConfig(({ mode, command }) => {
    const env = loadEnv(mode, process.cwd())
    const isBuild = command === 'build';
    const { VITE_APP_ENV } = env
    return {
        base: '/',
        plugins: createVitePlugins(env,isBuild),
        resolve: {
            // https://cn.vitejs.dev/config/#resolve-alias
            alias: {
                /** ~ 符号指向 项目根目录 */
                '~': path.resolve(__dirname, './'),
                /** @ 符号指向 src 目录 */
                '@': path.resolve(__dirname, './src')
            },
            // https://cn.vitejs.dev/config/#resolve-extensions
            extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue']
        },
        css: {
            preprocessorOptions: {
                scss: {
                    additionalData: `@use "@/assets/styles/variables.module.scss";`,
                },
            },
        },
        build: {
            // 根据环境变量决定是否开启压缩和生成 Source Map
            minify: VITE_APP_ENV !== 'dev' ? 'esbuild' : false,
            sourcemap: VITE_APP_ENV === 'dev' || VITE_APP_ENV === 'test',
            outDir: `dist/${VITE_APP_ENV}`, // 将不同环境的构建结果放入不同的文件夹
        },
        // vite 相关配置
        server: {
            // 服务器将会在端口 上启动。
            port: 3000,
            // 允许服务器在局域网中可被访问。
            host: true,
            // 服务器启动后自动在默认浏览器中打开项目
            open: false,
            // 配置开发服务器的代理。代理的作用是将特定路径的请求转发到目标服务器，以解决跨域问题。
            proxy: {
                // https://cn.vitejs.dev/config/#server-proxy
                '/dev-api': {
                    target: 'http://127.0.0.1:8080',
                    changeOrigin: true,
                    rewrite: (p) => p.replace(/^\/dev-api/, '')
                }
            }
        },

    }
})


const createVitePlugins = (env,isBuild = false) => {
    // vue() 支持 Vue 3 的单文件组件（.vue 文件）的编译和热更新
    const vitePlugins = [vue(),vueDevTools()]
    const autoImportPlugin = AutoImport({
        imports: [
            'vue',
            'vue-router',
            'pinia',
            '@vueuse/core',
            // 无需再文件里面写 import { useMessage } from 'naive-ui' 等
            {
                'naive-ui': [
                    'useDialog',
                    'useMessage',
                    'useNotification',
                    'useLoadingBar'
                ]
            }
        ],
        resolvers: [
        ],
        // 生成相应的自动导入json文件。
        eslintrc: {
            // 启用
            enabled: true,
            // 生成自动导入json文件位置
            filepath: './.eslintrc-auto-import.json',
            // 全局属性值
            globalsPropValue: true
        },
        dts: false
    })

    const componentsPlugin = Components({
        resolvers: [
            // 自动按需注册 Vue 组件的插件,无需在vue文件里面 写类似于 import {NButton} from 'naive-ui'的语句
            NaiveUiResolver()
        ]
    })


    vitePlugins.push(autoImportPlugin)
    vitePlugins.push(componentsPlugin);

    const { VITE_BUILD_COMPRESS } = env
    if (isBuild && VITE_BUILD_COMPRESS === 'gzip') {
        //使用gzip解压缩静态文件
        const compressionPlugin = compression({
            ext: '.gz',
            deleteOriginFile: false
        })
        vitePlugins.push(compressionPlugin);
    }
    return vitePlugins
}

