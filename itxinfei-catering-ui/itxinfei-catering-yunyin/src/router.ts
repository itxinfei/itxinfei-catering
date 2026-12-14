/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-catering
 * 描述：路由表（vue-router 3 迁 5；路由结构沿用 Vue 2 原文，仅去掉 Vue.use 与 webpackChunkName 注释）
 */
import { createRouter, createWebHashHistory } from 'vue-router'
import Layout from '@/layout/index.vue'

export default createRouter({
  history: createWebHashHistory(),
  scrollBehavior: (to: any, from: any, savedPosition: any) => {
    if (savedPosition) {
      return savedPosition
    }
    return { x: 0, y: 0 }
  },
  routes: [
    {
      path: '/login',
      component: () => import('@/views/login/index.vue'),
      meta: { title: '心飞餐饮', hidden: true }
    },
    {
      path: '/404',
      component: () => import('@/views/404.vue'),
      meta: { title: '心飞餐饮', hidden: true }
    },
    {
      path: '/',
      component: Layout,
      redirect: '/member',
      meta: {
        title: '账号管理',
        icon: 'main',
        roles: ['admin']
      },
      children: [
        {
          path: '/member',
          component: () => import('@/views/member/index.vue'),
          meta: {
            title: '账号管理'
          }
        },
        {
          path: '/member/add',
          component: () => import('@/views/member/addMember.vue'),
          meta: {
            title: '新增账号'
          }
        }
       ]
    },
    {
      path: '/shop',
      component: Layout,
      redirect: '/shop/about',
      meta: {
        title: '账号管理',
        icon: 'shop',
        roles: ['shop'],
        hidden: true
      },
      children: [
        {
          path: '/member',
          component: () => import('@/views/member/index.vue'),
          meta: {
            title: '账号管理'
          }
        },
        {
          path: '/member/add',
          component: () => import('@/views/member/addMember.vue'),
          meta: {
            title: '新增账号'
          }
        },
      ]
    },
    {
      path: '/shopAdmin',
      component: Layout,
      redirect: '/shop/about',
      meta: {
        title: '订单中心',
        icon: 'shop',
        roles: ['shop'],
        hidden: true
      },
      children: [
        {
          path: 'about',
          component: () => import('@/views/shopAbout/index.vue'),
          meta: {
            title: '订单中心',
            hidden: true,
          }
        },
      ]
    },
    {
      path: '/shopSet',
      component: Layout,
      redirect: '/shop/about',
      meta: {
        title: '平台配置',
        icon: 'shop',
        roles: ['shop'],
        hidden: true
      },
      children: [{
          path: 'member',
          component: () => import('@/views/member/index.vue'),
          meta: {
            title: '支付配置'
          }
        },
        {
          path: 'class',
          component: () => import('@/views/class/index.vue'),
          meta: {
            title: '新增支付'
          }
        },
        {
          path: 'fond',
          component: () => import('@/views/foodType/index.vue'),
          meta: {
            title: '备注配置'
          }
        }
       ]
    },
    {
      path: '*',
      redirect: '/404',
      meta: { hidden: true }
    }
  ]
})
