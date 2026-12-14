<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-catering
  描述：侧边栏（class component 迁 script setup；$router.options.routes 在 vue-router 5 用 getRoutes()）
-->
<template>
  <div>
    <div class="logo">
      <img src="./../../../assets/logo.png" width="122.5" alt="">
    </div>
    <el-scrollbar wrap-class="scrollbar-wrapper">
      <el-menu
        :default-openeds="defOpen"
        :default-active="defAct"
        :collapse="isCollapse"
        :background-color="variables.menuBg"
        :text-color="variables.menuText"
        :active-text-color="variables.menuActiveText"
        :unique-opened="false"
        :collapse-transition="false"
        mode="vertical"
      >
        <sidebar-item
          v-for="route in routes"
          :key="route.path"
          :item="route"
          :base-path="route.path"
          :is-collapse="isCollapse"
        />
      </el-menu>
    </el-scrollbar>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/store/modules/app'
import { useUserStore } from '@/store/modules/user'
import SidebarItem from './SidebarItem.vue'
import variables from '@/styles/variables'

const appStore = useAppStore()
const userStore = useUserStore()
const route = useRoute()
const router = useRouter()

const sidebar = computed(() => appStore.sidebar)
const roles = computed(() => userStore.roles)

// 按角色过滤顶级路由（vue-router 5 无 options.routes，用 getRoutes()）
const routes = computed(() => {
  const list = router.getRoutes().filter((n) => n.path !== '/:pathMatch(.*)*')
  const out: any[] = []
  list.forEach((n) => {
    if (n.meta?.roles && n.meta.roles[0] !== roles.value[0]) {
      return
    }
    out.push(n as any)
  })
  return out
})

const defOpen = computed(() => {
  const path = ['/']
  routes.value.forEach((n) => {
    if (n.meta?.roles && n.meta.roles[0] === roles.value[0]) {
      path.splice(0, 1, n.path)
    }
  })
  return path
})

const defAct = computed(() => route.path || '/brand')

const variablesData = variables

const isCollapse = computed(() => !sidebar.value.opened)
</script>

<style lang="scss">
.sidebar-container {
  // reset element-ui css
  .horizontal-collapse-transition {
    transition: 0s width ease-in-out, 0s padding-left ease-in-out, 0s padding-right ease-in-out;
  }

  .scrollbar-wrapper {
    overflow-x: hidden !important;
  }

  .el-scrollbar__view {
    height: 100%
  }

  .el-scrollbar__bar {
    &.is-vertical {
      right: 0px;
    }

    &.is-horizontal {
      display: none;
    }
  }
}
</style>

<style lang="scss" scoped>
.logo{
  text-align: center;
  background: $loginBg;
  height: 50px;
  padding: 5px;
  img{
    display: inline-block;
  }
}

.el-scrollbar {
  height: 100%
}
</style>
