import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { router } from './router'
import '@itxinfei/ui/styles/tokens.css'
import '@itxinfei/ui/styles/app.css'
import '@itxinfei/ui/styles/layout.css'
import './styles/layout.css'

createApp(App).use(createPinia()).use(router).mount('#app')
