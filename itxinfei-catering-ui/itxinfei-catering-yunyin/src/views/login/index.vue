<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-catering
  描述：登录页（class component 迁 script setup；element-ui Form/Input 迁 Element Plus；.native 事件修饰符移除）
-->
<template>
  <div class="login-container">
    <div class="header">
      <div class="container">
        <img src="./../../assets/logo.png" width="153.6" alt="" /> <span>|</span> 运营系统
      </div>
    </div>
    <div class="content">
      <el-form
        ref="loginFormRef"
        :model="loginForm"
        :rules="loginRules"
        class="login-form"
        autocomplete="on"
        label-position="left"
      >
        <div class="formBox">
          <div class="title-container"><img src="./../../assets/logo.png" width="153.6" alt="" /></div>
          <el-form-item prop="loginName">
            <el-input ref="loginNameRef" v-model="loginForm.loginName" name="username" type="text" autocomplete="on" placeholder="请输入用户名" />
          </el-form-item>
          <el-form-item prop="loginPass">
            <el-input :key="passwordType" ref="loginPassRef" v-model="loginForm.loginPass" :type="passwordType" placeholder="请输入密码" name="password" autocomplete="on" @keyup.enter="handleLogin" />
            <span class="show-pwd" @click="showPwd">
              <svg-icon :name="passwordType === 'password' ? 'eye-off' : 'eye-on'" />
            </span>
          </el-form-item>

          <!-- ds-allow-hardcode:start inline style legacy -->
          <el-button
            :loading="loading"
            type="primary"
            style="width:100%; margin-bottom:30px;"
            @click.prevent="handleLogin"
          >
            登录
          </el-button>
          <!-- ds-allow-hardcode:end -->
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted, nextTick } from 'vue'
import type { FormInstance } from 'element-plus'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/modules/user'
import { isValidUsername } from '@/utils/validate'

const router = useRouter()
const userStore = useUserStore()

const validateUsername = (rule: any, value: string, callback: Function) => {
  if (!isValidUsername(value)) {
    callback(new Error('请输入用户名'))
  } else {
    callback()
  }
}
const validatePassword = (rule: any, value: string, callback: Function) => {
  if (value.length < 5) {
    callback(new Error('密码必须在6位以上'))
  } else {
    callback()
  }
}
const loginFormRef = ref<FormInstance>()
const loginNameRef = ref()
const loginPassRef = ref()
const loginForm = reactive({
  loginName: 'admin',
  loginPass: 'admin'
})
const loginRules = {
  loginName: [{ validator: validateUsername, trigger: 'blur' }],
  loginPass: [{ validator: validatePassword, trigger: 'blur' }]
}
const passwordType = ref('password')
const loading = ref(false)
const showDialog = ref(false)

onMounted(() => {
  if (loginForm.loginName === '') {
    loginNameRef.value?.focus()
  } else if (loginForm.loginPass === '') {
    loginPassRef.value?.focus()
  }
})

const showPwd = () => {
  if (passwordType.value === 'password') {
    passwordType.value = ''
  } else {
    passwordType.value = 'password'
  }
  nextTick(() => {
    loginPassRef.value?.focus()
  })
}
// 登录
const handleLogin = () => {
  loginFormRef.value?.validate(async (valid: boolean) => {
    if (valid) {
      loading.value = true
      await userStore.Login(loginForm).then(() => {
        router.push({ path: '/' })
      }).catch(() => {
        ElMessage.error('用户名或密码错误！')
        loading.value = false
      })
    }
  })
}
</script>

<style lang="scss">
// References: https://www.zhangxinxu.com/wordpress/2018/01/css-caret-color-first-line/
@supports (-webkit-mask: none) and (not (cater-color: $loginCursorColor)) {
  .login-container .el-input {
    input { color: $loginCursorColor; }
    input::first-line { color: $lightGray; }
  }
}

.login-container {
  .el-input {
    display: inline-block;
    height: 47px;
    width: 85%;

    input {
      height: 47px;
      background: #fff;
      border: 0px;
      border-radius: 3px;
      padding: 12px 5px 12px 15px;
      color: #999;
      caret-color: #999;
      -webkit-appearance: none;

      &:-webkit-autofill {
        box-shadow: 0 0 0px 1000px #fff inset !important;
        -webkit-text-fill-color: #999 !important;
      }
    }
  }

  .el-form-item {
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: 5px;
    color: #454545;
  }
}
</style>

<style lang="scss" scoped>
.login-container {
  height: 100%;
  width: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background-color: $loginBg;
  .header{
    background: #fff;
    padding: 20px 0;
    .container{
      width: 1200px;
      margin: 0 auto;
      line-height: 52px;
      font-size: 28px;
      img{
        float: left;
      }
      span{
        display: inline-block;
        padding: 0 20px;
        color:#ccc;
      }
    }
  }
  .footer{
    background: #fff;
    color: #818693;
    text-align: center;
    font-size: 14px;
    line-height: 100px;
  }
  .content{
    flex:1;
    background: url("./../../assets/img_denglu_bj.png") top center no-repeat;
    background-size: cover;
  }
  .login-form {
    position: relative;
    max-width: 100%;
    top:50%;
    transform: translateY(-50%);
    overflow: hidden;
    .formBox{
      position: relative;
      background: #fff;
      border-radius: 16px;
      padding: 40px;
      left: 75%;
      transform: translateX(-50%);
      width: 450px;
    }
  }

  .tips {
    font-size: 14px;
    color: #fff;
    margin-bottom: 10px;

    span {
      &:first-of-type {
        margin-right: 16px;
      }
    }
  }

  .title-container {
    position: relative;
    margin: 20px;
    text-align: center;
    span{
      flex: 1;
      cursor:pointer;
      margin: 30px 0 40px 0;
      border-right: solid 1px #ccc;
    }
    span:last-child{
      border-right: none;
    }
    .act{
      color: $mine;
    }
  }
  .passwordChange{
   text-align: right;
   cursor: pointer;
  }
  .show-pwd {
    position: absolute;
    right: 10px;
    top: 7px;
    font-size: 16px;
    color: $darkGray;
    cursor: pointer;
    user-select: none;
  }
}
</style>
