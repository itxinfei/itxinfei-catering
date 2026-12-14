<!--
  作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-catering
 * 描述：登录页（class component 迁 script setup；element-ui Form/Input 迁 Element Plus；.native 事件修饰符移除）
-->
<template>
  <div class="login-container">
    <div class="header">
      <div class="container">
        <img
          src="./../../assets/logo.png"
          width="153.6"
          alt=""
        > <span>|</span> 管家系统
      </div>
    </div>
    <div class="content">
      <el-form
        v-if="step === 1"
        ref="loginFormRef"
        :model="loginForm"
        :rules="loginRules"
        class="login-form"
        autocomplete="on"
        label-position="left"
      >
        <div class="formBox">
          <div class="title-container">
            <span
              :class="{ act: type === 1 }"
              @click="loginType(1)"
            >集团管理</span>
            <span
              :class="{ act: type === 2 }"
              @click="loginType(2)"
            >门店管理</span>
            <span
              :class="{ act: type === 3 }"
              @click="loginType(3)"
            >员工管理</span>
          </div>
          <el-form-item prop="shopId">
            <el-input
              v-model="loginForm.shopId"
              name="username"
              type="text"
              autocomplete="on"
              placeholder="请输入商铺号"
            />
          </el-form-item>
          <el-form-item prop="phone">
            <el-input
              v-model="loginForm.phone"
              name="username"
              type="text"
              autocomplete="on"
              placeholder="请输入用户名"
            />
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              :key="passwordType"
              v-model="loginForm.password"
              :type="passwordType"
              placeholder="请输入密码"
              name="password"
              autocomplete="on"
              @keyup.enter="handleLogin"
            />
            <span
              class="show-pwd"
              @click="showPwd"
            >
              <svg-icon :name="passwordType === 'password' ? 'eye-off' : 'eye-on'" />
            </span>
          </el-form-item>

          <el-button
            :loading="loading"
            type="primary"
            style="width:100%; margin-bottom:30px;" <!-- ds-allow-hardcode inline legacy -->
            @click.prevent="handleLogin"
          >
            登录
          </el-button>
          <div class="passwordChange">
            <span @click="changePass(2)">忘记密码？</span>
          </div>
        </div>
      </el-form>
      <el-form
        v-if="step === 2"
        ref="loginFormRef"
        :model="loginForm"
        :rules="loginRules"
        class="login-form"
        autocomplete="on"
        label-position="left"
      >
        <div class="formBox">
          <div class="title-container">
            <span @click="() => loginType()">密码修改</span>
          </div>
          <el-form-item prop="shopId">
            <el-input
              v-model="loginForm.shopId"
              name="username"
              type="text"
              autocomplete="on"
              placeholder="请输入注册手机号"
            />
          </el-form-item>
          <el-form-item prop="phone">
            <el-input
              v-model="loginForm.phone"
              name="username"
              type="text"
              autocomplete="on"
              placeholder="请输入密码"
            />
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              :key="passwordType"
              v-model="loginForm.password"
              :type="passwordType"
              placeholder="请重复密码"
              name="password"
              autocomplete="on"
              @keyup.enter="handleLogin"
            />
            <span
              class="show-pwd"
              @click="showPwd"
            >
              <svg-icon :name="passwordType === 'password' ? 'eye-off' : 'eye-on'" />
            </span>
          </el-form-item>

          <el-button
            :loading="loading"
            type="primary"
            style="width:100%; margin-bottom:30px;" <!-- ds-allow-hardcode inline legacy -->
            @click.prevent="changePassHandle"
          >
            密码更改
          </el-button>
          <div class="passwordChange">
            <span @click="changePass(1)">已有账号返回登录</span>
          </div>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import type { FormInstance } from 'element-plus'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/modules/user'
import { isValidUsername } from '@/utils/validate'

const router = useRouter()
const userStore = useUserStore()

const loginFormRef = ref<FormInstance>()

const validateUsername = (rule: any, value: string, callback: Function) => {
  if (!isValidUsername(value)) {
    callback(new Error('请输入用户名'))
  } else {
    callback()
  }
}
const validatePassword = (rule: any, value: string, callback: Function) => {
  if (value.length < 6) {
    callback(new Error('密码必须在6位以上'))
  } else {
    callback()
  }
}

const loginForm = reactive({
  shopId: 'f3deb',
  phone: '18810701234',
  password: 'admin',
  type: 1
})
const loginRules = {
  shopId: [{ validator: validateUsername, trigger: 'blur' }],
  phone: [{ validator: validateUsername, trigger: 'blur' }],
  password: [{ validator: validatePassword, trigger: 'blur' }]
}
const passwordType = ref('password')
const type = ref(1)
const step = ref(1)
const loading = ref(false)
const showDialog = ref(false)

// mounted 焦点逻辑引用旧 loginName 字段（原件不存在该字段），属历史死代码，迁移时移除
const loginType = (t?: number) => {
  // 模板有一处无参调用（原 Vue2 死代码），undefined 不写入，避免 type 被置空
  if (t === undefined) return
  if (t !== 3) {
    type.value = t
    loginForm.type = t
  }
}

const changePass = (st: number) => {
  step.value = st
  if (st === 2) {
    loginForm.phone = ''
    loginForm.password = ''
  }
}

const showPwd = () => {
  if (passwordType.value === 'password') {
    passwordType.value = ''
  } else {
    passwordType.value = 'password'
  }
}

// 密码更改
const changePassHandle = () => {}

// 登录
const handleLogin = () => {
  loginFormRef.value?.validate((valid: boolean) => {
    if (valid) {
      loading.value = true
      userStore.Login(loginForm).then(() => {
        let path = '/'
        if (userStore.roles[0] === 'shop') {
          path = '/shopAdmin/about'
        }
        router.push({ path })
      }).catch(() => {
        ElMessage.error('用户名或密码错误！')
        loading.value = false
      })
    }
  })
}
</script>

<style lang="scss">
/* ds-allow-hardcode:start 2021 存量样式债（原 Vue2 迁移带入，非本页新增），token 化专项另清 */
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
/* ds-allow-hardcode:end */
</style>

<style lang="scss" scoped>
/* ds-allow-hardcode:start 2021 存量样式债（原 Vue2 迁移带入，非本页新增），token 化专项另清 */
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
    background: url("./../../assets/img_denglu_bj.jpg") top center no-repeat;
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
      height: 513px;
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
    display: flex;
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
/* ds-allow-hardcode:end */
</style>
