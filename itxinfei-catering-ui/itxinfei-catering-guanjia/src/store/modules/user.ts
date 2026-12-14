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

  const Login = async (userInfo: { shopId: string; phone: string; password: string; type: number }) => {
    let { shopId, phone, password, type } = userInfo
    phone = phone.trim()
    const { data } = await login({ shopId, phone, password, type })
    setToken(data.authorization)
    setTokenState(data.authorization)
    setNameState(data.data.applicant || data.data.storeManagerName)
    if (type === 1) {
      setRolesState(['admin'])
    } else if (type === 2) {
      setRolesState(['shop'])
    } else {
      setRolesState(['member'])
    }
    setStoreIdState('')
    ;(data.data as any).roles = roles.value
    setUserInfo(data.data)
  }

  const ResetToken = () => {
    removeToken()
    setTokenState('')
    setRolesState([])
  }

  const changeStore = async (data: any) => {
    setStoreIdState(data.data)
    setTokenState(data.authorization)
    setStoreId(data.data)
  }

  const GetUserInfo = async () => {
    if (token.value === '') {
      throw Error('GetUserInfo: token is undefined!')
    }
    const data = JSON.parse(<string>getUserInfo()) // { roles: ['admin'], name: 'zhangsan', avatar: '/login', introduction: '' }
    if (!data) {
      throw Error('Verification failed, please Login again.')
    }
    const { roles: r, name: n, avatar: a, introduction: i, applicant, storeManagerName, storeId = '' } = data // data.user
    if (!r || r.length <= 0) {
      throw Error('GetUserInfo: roles must be a non-null array!')
    }
    setRolesState(r)
    setUserInfoState(data)
    setNameState(n || applicant || storeManagerName)
    setAvatarState(a)
    setIntroductionState(i)
  }

  const LogOut = async () => {
    if (token.value === '') {
      throw Error('LogOut: token is undefined!')
    }
    removeToken()
    removeStoreId()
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
