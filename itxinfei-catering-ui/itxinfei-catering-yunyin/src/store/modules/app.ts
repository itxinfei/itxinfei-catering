/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-catering
 * 描述：应用级状态（侧栏开合、设备类型），vuex-module-decorators class store 迁 Pinia setup 风格
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getSidebarStatus, setSidebarStatus } from '@/utils/cookies'

export enum DeviceType {
  Mobile,
  Desktop,
}

export const useAppStore = defineStore('app', () => {
  const sidebar = ref({
    opened: getSidebarStatus() !== 'closed',
    withoutAnimation: false
  })
  const device = ref<DeviceType>(DeviceType.Desktop)

  const toggleSideBar = (withoutAnimation: boolean) => {
    sidebar.value.opened = !sidebar.value.opened
    sidebar.value.withoutAnimation = withoutAnimation
    setSidebarStatus(sidebar.value.opened ? 'opened' : 'closed')
  }

  const closeSideBar = (withoutAnimation: boolean) => {
    sidebar.value.opened = false
    sidebar.value.withoutAnimation = withoutAnimation
    setSidebarStatus('closed')
  }

  const toggleDevice = (value: DeviceType) => {
    device.value = value
  }

  return { sidebar, device, toggleSideBar, closeSideBar, toggleDevice }
})
