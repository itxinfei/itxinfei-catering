<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-catering
  描述：店铺概况页（class component 迁 script setup + Pinia store）
-->
<template>
  <div class="dashboard-container">
    <div class="container">
      店铺概况
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useUserStore } from '@/store/modules/user'

const userStore = useUserStore()

const name = computed(() => userStore.name)
const roles = computed(() => userStore.roles)
</script>

<style lang="scss" scoped>
  .dashboard {
    &-container {
      margin: 30px;
      .container{
        display: flex;
        flex-wrap: wrap;
      }
    }
  }
</style>
