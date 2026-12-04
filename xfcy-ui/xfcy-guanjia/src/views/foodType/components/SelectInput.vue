<template>
  <div class="selectInput">
    <el-input
      v-model="keyValue"
      type="text"
      style="width: 100%"
      placeholder="请输入口味"
      @focus="selectFlavor(true)"
      @blur="outSelect(false)"
      @input="inputHandle"
    />
    <div
      v-if="mak"
      class="flavorSelect"
    >
      <span
        v-for="(it, ind) in dishFlavorsData"
        :key="ind"
        class="items"
        @click="checkOption(it, ind)"
      >{{ it.flavor }}</span>
      <span
        v-if="dishFlavorsData.length === 0"
        class="none"
      >无数据</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const props = defineProps<{
  dishFlavorsData?: any[]
  value?: any
  index?: number
}>()

const emit = defineEmits<{
  (e: 'select', flavor: any, index: any, ind: any): void
}>()

const keyValue = ref('')
const mak = ref(false)

onMounted(() => {
  keyValue.value = String(props.value)
})

const selectFlavor = (st: boolean) => {
  mak.value = st
}

const outSelect = (st: boolean) => {
  setTimeout(() => {
    mak.value = st
  }, 200)
}

const inputHandle = (_val: any) => {
  selectFlavor(false)
}

const checkOption = (val: any, _ind: any) => {
  emit('select', val.flavor, props.index, _ind)
  keyValue.value = val.flavor
}
</script>

<style lang="scss" scoped>
.selectInput{
  position: relative;
  width: 100%;
  min-width: 100px;
  .flavorSelect{
    position: absolute;
    width: 100%;
    padding: 0 10px;
    border-radius: 3px;
    border: solid 1px $mine;
    line-height: 30px;
    text-align: center;
    background: #fff;
    top:50px;
    z-index: 99;
    .items{
      cursor: pointer;
      display: inline-block;
      width: 100%;
      line-height: 35px;
      border-bottom:solid 1px #f4f4f4;
      color:#666;
    }
    .none{
       font-size: 14px;

    }
  }
}
</style>
