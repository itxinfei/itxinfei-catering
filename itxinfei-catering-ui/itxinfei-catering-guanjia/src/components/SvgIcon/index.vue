<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-catering
  描述：SVG 图标组件（vue-svgicon 迁 import.meta.glob 内联方案；模板用法 <svg-icon :name="x" /> 不变）
-->
<template>
  <svg class="svg-icon" aria-hidden="true" v-html="inner" />
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  name: string
}>()

// 构建期内联全部 svg 源文件内容（替代 vite-plugin-svg-icons 方案，插件与 Vite 8 不兼容）
const iconModules = import.meta.glob('/src/icons/svg/*.svg', {
  query: '?raw',
  import: 'default'
}) as unknown as Record<string, string>

const inner = computed(() => {
  const file = Object.keys(iconModules).find((f) => f.endsWith(`/${props.name}.svg`))
  return file ? iconModules[file] : ''
})
</script>

<style scoped>
.svg-icon {
  display: inline-block;
  width: 16px;
  height: 16px;
  color: inherit;
  fill: none;
  stroke: currentColor;
  vertical-align: -0.15em;
}
</style>
