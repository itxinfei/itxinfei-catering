/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-catering
 * 描述：Pinia 实例（Vuex 迁 Pinia 时 store/index.ts 唯一落点）
 */
import { createPinia } from 'pinia'
import { createPersistedState } from 'pinia-plugin-persistedstate'
import { useAppStore } from './modules/app'
import { useUserStore } from './modules/user'

const store = createPinia()
store.use(createPersistedState())

export { useAppStore, useUserStore }
export default store
