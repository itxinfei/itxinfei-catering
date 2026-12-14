<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-catering
  描述：侧边栏菜单项（class component 迁 script setup；element-ui slot= 迁 EP 插槽；node path 迁 path-browserify）
-->
<template>
  <div>
    <div
      v-if="!item.meta || !item.meta.hidden"
      :class="['menu-wrapper', isCollapse ? 'simple-mode' : 'full-mode', { 'first-level': isFirstLevel }]"
    >
      <template v-if="theOnlyOneChild && !theOnlyOneChild.children">
        <sidebar-item-link
          v-if="theOnlyOneChild.meta"
          :to="resolvePath(theOnlyOneChild.path)"
        >
          <el-menu-item
            :index="resolvePath(theOnlyOneChild.path)"
            :class="{ 'submenu-title-noDropdown': isFirstLevel }"
          >
            <svg-icon
              v-if="theOnlyOneChild.meta.icon"
              :name="theOnlyOneChild.meta.icon"
            />
            <span>{{ theOnlyOneChild.meta.title }}</span>
          </el-menu-item>
        </sidebar-item-link>
      </template>
      <el-submenu
        v-else
        :index="resolvePath(item.path)"
      >
        <template #title>
          <svg-icon
            v-if="item.meta && item.meta.icon"
            :name="item.meta.icon"
          />
          <span>{{ item.meta && item.meta.title }}</span>
        </template>
        <template v-if="item.children">
          <sidebar-item
            v-for="child in item.children"
            :key="child.path"
            :item="child"
            :is-collapse="isCollapse"
            :is-first-level="false"
            :base-path="resolvePath(child.path)"
            class="nest-menu"
          />
        </template>
      </el-submenu>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import path from 'path-browserify'
import { useUserStore } from '@/store/modules/user'
import type { RouteRecordRaw } from 'vue-router'
import { isExternal } from '@/utils/validate'
import SidebarItemLink from './SidebarItemLink.vue'

const props = defineProps<{
  item: RouteRecordRaw
  isCollapse?: boolean
  isFirstLevel?: boolean
  basePath?: string
}>()

const userStore = useUserStore()

const showingChildNumber = computed(() => {
  if (props.item.children) {
    const showingChildren = props.item.children.filter((c) => {
      if (c.meta?.hidden) {
        return false
      }
      return true
    })
    return showingChildren.length
  }
  return 0
})

const roles = computed(() => userStore.roles)

const theOnlyOneChild = computed(() => {
  if (showingChildNumber.value > 0) {
    return null
  }
  if (props.item.children) {
    for (let child of props.item.children) {
      if (!child.meta || !child.meta.hidden) {
        return child
      }
    }
  }
  // If there is no children, return itself with path removed,
  // because this.basePath already contains item's path information
  return { ...props.item, path: '' }
})

const resolvePath = (routePath: string) => {
  if (isExternal(routePath)) {
    return routePath
  }
  if (isExternal(props.basePath || '')) {
    return props.basePath
  }
  return path.resolve(props.basePath || '', routePath)
}
</script>

<style lang="scss">
.el-submenu.is-active > .el-submenu__title {
  color: $subMenuActiveText !important;
}

.full-mode {
  .nest-menu .el-submenu>.el-submenu__title,
  .el-submenu .el-menu-item {
    min-width: $sideBarWidth !important;
    background-color: $subMenuBg !important;

    &:hover {
      background-color: $subMenuHover !important;
    }
  }
}

.simple-mode {
  &.first-level {
    .submenu-title-noDropdown {
      padding: 0 !important;
      position: relative;

      .el-tooltip {
        padding: 0 !important;
      }
    }

    .el-submenu {
      overflow: hidden;

      &>.el-submenu__title {
        padding: 0px !important;

        .el-submenu__icon-arrow {
          display: none;
        }

        &>span {
          visibility: hidden;
        }
      }
    }
  }
}
.el-icon-arrow-down:before{
  color:#fff;
}
.el-submenu__title{
  font-size: 16px !important;
  position: relative;
  z-index: 9;
  svg{
    margin-right: 5px !important;
    width: 28px !important;
    height: 28px !important;
  }
}
.el-menu-item{
  position: relative;
  font-size: 14px !important;
  padding-left: 52px !important;
  &::before{
    position: absolute;
    left:26px;
    top:-24px;
    content: '';
    width: 15px;
    height: 50px;
    border-left: dotted 1px #7b7e88;
    border-bottom: dotted 1px #7b7e88;
  }
}
</style>

<style lang="scss" scoped>
.svg-icon {
  margin-right: 16px;
}

.simple-mode {
  .svg-icon {
    margin-left: 20px;
  }
}
</style>
