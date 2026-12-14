<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-catering
  描述：顶部导航栏（class component 迁 script setup；element-ui $message 迁 ElMessage；模板与样式逐字沿用原件）
-->
<template>
  <div class="navbar">
    <!--    <breadcrumb-->
    <!--      id="breadcrumb-container"-->
    <!--      class="breadcrumb-container"-->
    <!--    />-->
    <div class="right-menu">
      <div v-if="roles == 'shop'">
        当前店铺：
        <el-select
          v-model="storeId"
          placeholder="请选择"
          style="margin-right:10px;"
          size="small"
          @change="changHandle"
        >
          <el-option
            v-for="item in userInfo.stores"
            :key="item.storeId"
            :label="item.storeName"
            :value="item.storeId"
          />
        </el-select>
        店长：
      </div>
      <div class="avatar-wrapper">
        {{ name }}
      </div>
      <img
        src="./../../../assets/icons/btn_close@2x.png"
        class="outLogin"
        alt="退出"
        @click="logout"
      >
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/store/modules/user'
import { changStore } from '@/api/shopSet'

const userStore = useUserStore()
const route = useRoute()
const router = useRouter()

const roles = computed(() => userStore.roles[0] || '')
const userInfo = computed(() => userStore.userInfo)
const name = computed(() => userStore.name)
const storeId = computed({
  get: () => (userStore.storeId || userStore.userInfo.stores?.[0]?.storeId || '') as string,
  set: (v: string) => {
    userStore.storeId = v
  }
})

const changHandle = () => {
  changStore({ storeId: storeId.value }).then((res) => {
    userStore.changeStore(res.data)
    if (route.path === '/shopAdmin/about') {
      router.go(0)
    } else {
      router.push('/shopAdmin/about')
    }
  }).catch((err) => {
    ElMessage.error('请求出错了：' + err)
  })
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
