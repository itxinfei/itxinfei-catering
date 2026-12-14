<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-catering
  描述：主内容区（class component 迁 script setup）
-->
<template>
  <section class="app-main">
    <transition name="fade-transform" mode="out-in">
      <router-view />
    </transition>
  </section>
</template>

<script setup lang="ts"></script>

<style lang="scss" scoped>
.app-main {
  overflow: hidden;
}
</style>
