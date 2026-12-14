<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-catering
  描述：菜单链接（外链或路由链接，class component 迁 script setup）
-->
<template>
  <a
    v-if="isExternal(to)"
    :href="to"
    target="_blank"
    rel="noopener"
  >
    <slot />
  </a>
  <router-link v-else :to="to">
    <slot />
  </router-link>
</template>

<script setup lang="ts">
import { isExternal } from '@/utils/validate'

defineProps<{
  to: string
}>()
</script>
