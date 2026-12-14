/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-catering
 * 描述：路由守卫（vuex UserModule 迁 Pinia useUserStore；next 回调沿用，Vue Router 5 仍支持）
 */
import router from './router'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import { ElMessage } from 'element-plus'
// vue-router 5 无 Route 导出，守卫参数用 any（存量代码宽松口径）
import { useUserStore } from '@/store'

NProgress.configure({ showSpinner: false })

const whiteList = ['/login']

router.beforeEach(async (to: any, _: any, next: any) => {
  // Start progress bar
  NProgress.start()

  const userStore = useUserStore()

  // Determine whether the user has logged in
  if (userStore.token) {
    if (to.path === '/login') {
      // If is logged in, redirect to the home page
      next({ path: '/' })
      NProgress.done()
    } else {
      // Check whether the user has obtained his permission roles
      if (userStore.roles.length === 0) {
        try {
          // Get user info, including roles
          await userStore.GetUserInfo()
          // Set the replace: true, so the navigation will not leave a history record
          next({ ...to, replace: true })
        } catch (err) {
          // Remove token and redirect to login page
          userStore.ResetToken()
          ElMessage.error(err || 'Has Error')
          next(`/login?redirect=${to.path}`)
          NProgress.done()
        }
      } else {
        next()
      }
    }
  } else {
    // Has no token
    if (whiteList.indexOf(to.path) !== -1) {
      // In the free login whitelist, go directly
      next()
    } else {
      // Other pages that do not have permission to access are redirected to the login page.
      next(`/login?redirect=${to.path}`)
      NProgress.done()
    }
  }
})

router.afterEach((to: any) => {
  // Finish progress bar
  NProgress.done()

  // set page title
  document.title = to.meta.title
})
