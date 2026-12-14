<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-catering
  描述：省市区级联（vue-area-linkage 全局组件迁本地 el-cascader，保 v-model/level/data 用法）
-->
<template>
  <el-cascader
    v-model="innerValue"
    :options="options"
    :props="{ checkStrictly: true, emitPath: false, expandTrigger: 'hover' }"
    clearable
  />
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { pca } from 'area-data'

const props = defineProps<{
  modelValue?: any[]
  type?: string
  level?: number
  data?: any
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: any[]): void
}>()

// area-data 的 pca 为 { 省: { 市: [区] } } 结构，展开为 el-cascader options
const provinces = Object.keys(pca)
const options = provinces.map((p) => ({
  value: p,
  label: p,
  children: Object.keys(pca[p] as Record<string, string[]>).map((c) => ({
    value: c,
    label: c,
    children: (pca[p][c] as unknown as string[]).map((a) => ({ value: a, label: a }))
  }))
}))

const innerValue = ref<any[]>([])

watch(
  () => props.modelValue,
  (v) => {
    innerValue.value = Array.isArray(v) ? [...v] : []
  },
  { immediate: true }
)

watch(innerValue, (v) => {
  emit('update:modelValue', v)
})
</script>
