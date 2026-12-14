<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-catering
  描述：顶部导航栏（class component 迁 script setup + Pinia store；门店切换为 guanjia 独有功能，yunyin 原版无）
-->
<template>
  <div class="navbar">
<!--    <breadcrumb-->
<!--      id="breadcrumb-container"-->
<!--      class="breadcrumb-container"-->
<!--    />-->
    <div class="right-menu">
        <div class="avatar-wrapper">
          {{name}}
        </div>
      <img src="./../../../assets/icons/btn_close@2x.png" class="outLogin" @click="logout" alt="退出">
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAppStore } from '@/store/modules/app'
import { DeviceType } from '@/store/modules/app'
import { useUserStore } from '@/store/modules/user'

const router = useRouter()
const route = useRoute()
const appStore = useAppStore()
const userStore = useUserStore()

const sidebar = computed(() => appStore.sidebar)
const device = computed(() => appStore.device.toString())
const name = computed(() => userStore.name)

const toggleSideBar = () => {
  appStore.toggleSideBar(false)
}

const logout = async () => {
  await userStore.LogOut()
  router.push(`/login?redirect=${route.fullPath}`)
}
</script>

<style lang="scss" scoped>
.navbar {
  height: 50px;
  overflow: hidden;
  position: relative;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0,21,41,.08);

  .hamburger-container {
    line-height: 46px;
    height: 100%;
    float: left;
    padding: 0 15px;
    cursor: pointer;
    transition: background .3s;
    -webkit-tap-highlight-color:transparent;

    &:hover {
      background: rgba(0, 0, 0, .025)
    }
  }

  .breadcrumb-container {
    float: left;
  }

  .right-menu {
    float: right;
    display: flex;
    margin-right: 15px;
    height: 100%;
    line-height: 50px;
    color:$mine;
    img{
      margin-top: 14px;
      margin-left: 10px;
      width: 25px;
      height: 25px;
    }
    .outLogin{
      cursor: pointer;
    }
    &:focus {
      outline: none;
    }

    .right-menu-item {
      display: inline-block;
      padding: 0 8px;
      height: 100%;
      font-size: 18px;
      color: #5a5e66;
      vertical-align: text-bottom;

      &.hover-effect {
        cursor: pointer;
        transition: background .3s;

        &:hover {
          background: rgba(0, 0, 0, .025)
        }
      }
    }

    .avatar-container {
      margin-right: 30px;

      .avatar-wrapper {
        margin-top: 5px;
        position: relative;

        .user-avatar {
          cursor: pointer;
          width: 40px;
          height: 40px;
          border-radius: 10px;
        }

        .el-icon-caret-bottom {
          cursor: pointer;
          position: absolute;
          right: -20px;
          top: 25px;
          font-size: 12px;
        }
      }
    }
  }
}
</style>
