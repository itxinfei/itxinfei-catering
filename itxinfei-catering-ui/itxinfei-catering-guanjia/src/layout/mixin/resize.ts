/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-catering
 * 描述：设备自适应 composable（ResizeMixin class 迁 composable；引用方为 layout/index.vue）
 */
import { onBeforeMount, onBeforeUnmount, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { DeviceType, useAppStore } from '@/store/modules/app'

const WIDTH = 992 // refer to Bootstrap's responsive design

export function useResize() {
  const appStore = useAppStore()
  const route = useRoute()

  const isMobile = () => {
    const rect = document.body.getBoundingClientRect()
    return rect.width - 1 < WIDTH
  }

  const resizeHandler = () => {
    if (!document.hidden) {
      const mobile = isMobile()
      appStore.toggleDevice(mobile ? DeviceType.Mobile : DeviceType.Desktop)
      if (mobile) {
        appStore.closeSideBar(true)
      }
    }
  }

  onBeforeMount(() => {
    window.addEventListener('resize', resizeHandler)
  })

  onMounted(() => {
    if (isMobile()) {
      appStore.toggleDevice(DeviceType.Mobile)
      appStore.closeSideBar(true)
    }
  })

  onBeforeUnmount(() => {
    window.removeEventListener('resize', resizeHandler)
  })

  // 路由切换时移动端自动收起侧栏
  watch(
    () => route.path,
    () => {
      if (appStore.device === DeviceType.Mobile && appStore.sidebar.opened) {
        appStore.closeSideBar(false)
      }
    }
  )
}
