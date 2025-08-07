import {setupNaiveDiscreteApi} from "@/plugins/naive-ui/naiveDiscreteApi.js";
import icons from "@/plugins/icon/icons.js";

export default function installPlugins(app){
    // 挂载 naive ui 消息组件
    setupNaiveDiscreteApi()
    app.use(icons)
}