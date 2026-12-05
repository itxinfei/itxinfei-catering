import Cookies from 'js-cookie'

// App
const sidebarStatusKey = 'sidebar_status'
export const getSidebarStatus = () => Cookies.get(sidebarStatusKey)
export const setSidebarStatus = (sidebarStatus: string) => Cookies.set(sidebarStatusKey, sidebarStatus)

// User
const tokenKey = 'token'
export const getToken = () => Cookies.get(tokenKey)
export const setToken = (token: string) => Cookies.set(tokenKey, token)
export const removeToken = () => Cookies.remove(tokenKey)

// userInfo

const userInfoKey = 'userInfo'
export const getUserInfo = () => Cookies.get(userInfoKey)
export const setUserInfo = (useInfor: Object) => Cookies.set(userInfoKey, useInfor as string)
export const removeUserInfo = () => Cookies.remove(userInfoKey)

// Store
const storeIdKey = 'storeId'
export const getStoreId = () => Cookies.get(storeIdKey)
export const setStoreId = (storeId: string) => Cookies.set(storeIdKey, storeId)
export const removeStoreId = () => Cookies.remove(storeIdKey)
