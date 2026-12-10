import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'
import { createAuthGuard } from '@itxinfei/auth'
import PosLayout from './layouts/PosLayout.vue'
import { useUserStore } from './stores/user'

export const router = createRouter({
  // 演示构建（.env.demo）走 hash，避免静态托管没有 SPA fallback 时刷新 404
  history: import.meta.env.VITE_HASH_ROUTER === 'true' ? createWebHashHistory() : createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('./views/LoginView.vue'),
      meta: { title: '登录', public: true },
    },
    { path: '/', redirect: '/tables' },
    {
      path: '/',
      component: PosLayout,
      children: [
        {
          path: 'tables',
          name: 'tables',
          component: () => import('./views/TablesView.vue'),
          meta: { title: '桌台盘点' },
        },
        {
          path: 'order/:tableId',
          name: 'order',
          component: () => import('./views/OrderView.vue'),
          meta: { title: '点餐收银' },
        },
      ],
    },
    { path: '/:pathMatch(.*)*', redirect: '/tables' },
  ],
})

router.beforeEach(
  createAuthGuard({
    loginName: 'login',
    homeName: 'tables',
    isLoggedIn: () => useUserStore().isLoggedIn,
  }),
)
