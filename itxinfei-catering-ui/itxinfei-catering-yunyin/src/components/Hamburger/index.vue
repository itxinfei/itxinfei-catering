<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-catering
  描述：折叠按钮（class component 迁 script setup）
-->
<template>
  <div
    :class="[{ 'is-active': isActive }]"
    @click="toggleClick"
  >
    <svg-icon
      name="hamburger"
    />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  isActive?: boolean
}>()

const emit = defineEmits<{
  (e: 'toggleClick'): void
}>()

const toggleClick = () => {
  emit('toggleClick')
}
</script>

<style lang="scss" scoped>
.svg-icon {
  vertical-align: middle;
}

.is-active {
  transform: rotate(180deg);
}
</style>
