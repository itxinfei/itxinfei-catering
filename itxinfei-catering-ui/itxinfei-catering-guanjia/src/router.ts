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
      redirect: '/brand',
      meta: {
        title: '集团管理',
        icon: 'main',
        roles: ['admin']
      },
      children: [
        {
          path: 'brand',
          component: () => import('@/views/brand/index.vue'),
          meta: { title: '品牌管理' }
        },
        {
          path: '/brand/add',
          component: () => import('@/views/brand/addBrand.vue'),
          meta: { title: '添加品牌', hidden: true }
        },
        {
          path: '/shop',
          component: () => import('@/views/shop/index.vue'),
          meta: { title: '门店管理' }
        },
        {
          path: '/shop/add',
          component: () => import('@/views/shop/addShop.vue'),
          meta: { title: '添加门店', hidden: true }
        },
        {
          path: '/shopowner',
          component: () => import('@/views/shopowner/index.vue'),
          meta: { title: '店长管理' }
        },
        {
          path: '/shopowner/addShopowner',
          component: () => import('@/views/shopowner/addShopowner.vue'),
          meta: { title: '添加店长', hidden: true }
        }
      ]
    },
    {
      path: '/shopAdmin',
      component: Layout,
      redirect: '/shop/about',
      meta: {
        title: '门店管理',
        icon: 'shop',
        roles: ['shop']
      },
      children: [
        {
          path: 'about',
          component: () => import('@/views/shopAbout/index.vue'),
          meta: { title: '门店概况' }
        },
        {
          path: 'member',
          component: () => import('@/views/member/index.vue'),
          meta: { title: '员工管理' }
        },
        {
          path: 'class',
          component: () => import('@/views/class/index.vue'),
          meta: { title: '分类管理' }
        },
        {
          path: '/member/add',
          component: () => import('@/views/member/addMember.vue'),
          meta: { title: '添加员工', hidden: true }
        },
        {
          path: 'fond',
          component: () => import('@/views/foodType/index.vue'),
          meta: { title: '菜品管理' }
        },
        {
          path: '/fond/add',
          component: () => import('@/views/foodType/addFoodtype.vue'),
          meta: { title: '添加菜品', hidden: true }
        },
        {
          path: 'setmeal',
          component: () => import('@/views/package/index.vue'),
          meta: { title: '套餐管理' }
        },
        {
          path: '/setmeal/add',
          component: () => import('@/views/package/addSetmeal.vue'),
          meta: { title: '添加套餐', hidden: true }
        },
        {
          path: 'shopTable',
          component: () => import('@/views/shopTable/index.vue'),
          meta: { title: '桌台管理' }
        },
        {
          path: '/shopTable/add',
          component: () => import('@/views/shopTable/addTable.vue'),
          meta: { title: '新增桌台', hidden: true }
        },
        {
          path: 'area',
          component: () => import('@/views/area/index.vue'),
          meta: { title: '区域管理' }
        },
        {
          path: 'accounts',
          component: () => import('@/views/account/index.vue'),
          meta: { title: '挂账管理' }
        },
        {
          path: '/accounts/add',
          component: () => import('@/views/account/addAccount.vue'),
          meta: { title: '添加挂账', hidden: true }
        },
        {
          path: '/accounts/order',
          component: () => import('@/views/account/order.vue'),
          meta: { title: '订单详情', hidden: true }
        },
        {
          path: '/accounts/repayment',
          component: () => import('@/views/account/repayment.vue'),
          meta: { title: '还款', hidden: true }
        },
        {
          path: 'shop/set',
          component: () => import('@/views/shopSet/index.vue'),
          meta: { title: '门店设置' }
        }
      ]
    },
    {
      path: '/chart',
      component: Layout,
      redirect: '/chart/about',
      meta: {
        title: '收银报表',
        icon: 'shop',
        roles: ['shop']
      },
      children: [
        {
          path: 'about',
          component: () => import('@/views/chart/index.vue'),
          meta: { title: '营收概况' }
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
