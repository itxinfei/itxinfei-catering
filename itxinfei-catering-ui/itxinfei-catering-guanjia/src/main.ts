/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-catering
 * 描述：应用入口（Vue 3 迁移版：createApp + Pinia + vue-router 5 + Element Plus）
 */
import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import 'normalize.css'
import '@/styles/index.scss'
// 主题变量覆盖（Element Plus CSS 变量口径，替代旧 $--* SCSS 变量）
import '@/styles/element-variables.scss'
import App from '@/App.vue'
import store from '@/store'
import router from '@/router'
import SvgIcon from '@/components/SvgIcon/index.vue'
import AreaCascader from '@/components/AreaCascader/index.vue'
import '@/permission'

const app = createApp(App)

app.use(store)
app.use(router)
app.use(ElementPlus)
app.component('svg-icon', SvgIcon)
app.component('area-cascader', AreaCascader)

app.mount('#app')
