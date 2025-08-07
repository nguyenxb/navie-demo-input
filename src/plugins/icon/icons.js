import * as ionicons5 from '@vicons/ionicons5'
import * as antd from '@vicons/antd'

export default {
    install: (app) => {
        const icons = []
        // 加载 ionicons5
        for (const key in ionicons5) {
            const component = ionicons5[key];
            if (component.name) {
                icons[component.name] = component;
            }
        }
        // 加载 antd
        for (const key in antd) {
            const component = antd[key];
            if (component.name) {
                icons[component.name] = component;
            }
        }
        app.config.globalProperties.$icon = icons
    },
};