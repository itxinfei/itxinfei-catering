<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-catering
  描述：页面标题条（class component 迁 script setup；slot 用法不变）
-->
<template>
  <div class="HeadLable">
    <span
      v-if="goback"
      class="goBack"
      @click="goBack"
    ><img
      src="@/assets/icons/btn_back@2x.png"
      alt=""
    > 返回</span>
    <span v-if="!butList">{{ title }}</span>
    <div v-if="butList">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

defineProps<{
  goback?: boolean
  butList?: boolean
  title?: string
}>()

const router = useRouter()

const goBack = () => {
  router.go(-1)
}
</script>

<style lang="scss" scoped>
.HeadLable{
  position: absolute;
  background: #fff;
  height: 50px;
  width: 300px;
  padding-left: 20px;
  line-height: 50px;
  top:0px;
  left: 0px;
  opacity: 0;
  animation: opacity 500ms ease-out 800ms forwards;
  .goBack{
    border-right: solid 1px #ccc;
    padding-right: 14px;
    margin-right: 10px;
    color: #666;
    cursor: pointer;
    img{
      position: relative;
      top:16px;
      margin-right: 5px;
      width: 18px;
      height: 18px;
      float: left;
    }
  }
}
@keyframes opacity {
   0% {
     opacity: 0;
     left: 80px;
   }
   100% {
     opacity: 1;
     left: 0;
   }
 }
</style>
