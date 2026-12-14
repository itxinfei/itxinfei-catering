/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-catering
 * 描述：登录态（token/用户信息），vuex-module-decorators class store 迁 Pinia setup 风格
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { login } from '@/api/users'
import {
  getToken,
  setToken,
  removeToken,
  getStoreId,
  setStoreId,
  removeStoreId,
  setUserInfo,
  getUserInfo,
  removeUserInfo
} from '@/utils/cookies'

export const useUserStore = defineStore('user', () => {
  const token = ref<string>(getToken() || '')
  const name = ref<string>('')
  const avatar = ref<string>('')
  const storeId = ref<string>(getStoreId() || '')
  const introduction = ref<string>('')
  const userInfo = ref<Record<string, any>>({})
  const roles = ref<string[]>([])

  const setTokenState = (value: string) => {
    token.value = value
  }
  const setNameState = (value: string) => {
    name.value = value
  }
  const setUserInfoState = (value: any) => {
    userInfo.value = value
  }
  const setAvatarState = (value: string) => {
    avatar.value = value
  }
  const setIntroductionState = (value: string) => {
    introduction.value = value
  }
  const setRolesState = (value: string[]) => {
    roles.value = value
  }
  const setStoreIdState = (value: string) => {
    storeId.value = value
  }

  const Login = async (userInfo: { loginName: string; loginPass: string }) => {
    let { loginName, loginPass } = userInfo
    const { data } = await login({ loginName, loginPass })
    setToken(data.authorization)
    setTokenState(data.authorization)
    setNameState(data.data.loginname)
    setUserInfoState(data)
    // 侧栏按 roles 过滤菜单（guanjia 版 SidebarItem 行为）；后端未回 roles 时兜底 admin 全量
    const info: any = data.data || {}
    setRolesState(info.roles && info.roles.length ? info.roles : ['admin'])
  }

  const changeStore = async (data: any) => {
    setStoreIdState(data.data)
    setTokenState(data.authorization)
    setStoreId(data.data)
  }

  const ResetToken = () => {
    removeToken()
    setTokenState('')
    setRolesState([])
    removeStoreId()
    removeUserInfo()
  }

  const GetUserInfo = async () => {
    if (token.value === '') {
      throw Error('GetUserInfo: token is undefined!')
    }
    const data = JSON.parse(<string>getUserInfo())
    if (!data) {
      throw Error('Verification failed, please Login again.')
    }
    if (!data.roles || data.roles.length <= 0) {
      throw Error('GetUserInfo: roles must be a non-null array!')
    }
    setRolesState(data.roles)
    setUserInfoState(data)
  }

  const LogOut = async () => {
    if (token.value === '') {
      throw Error('LogOut: token is undefined!')
    }
    removeToken()
    removeUserInfo()
    setTokenState('')
    setRolesState([])
  }

  return {
    token,
    name,
    avatar,
    storeId,
    introduction,
    userInfo,
    roles,
    Login,
    ResetToken,
    changeStore,
    GetUserInfo,
    LogOut
  }
})
