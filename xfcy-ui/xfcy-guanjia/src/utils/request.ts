/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/xfcy
 * 描述：axios 实例（element-ui Message 迁 Element Plus ElMessage）
 */
import axios from 'axios'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/store'

const service = axios.create({
  baseURL: 'http://canzg-wsl.itheima.net:8081/',
  timeout: 5000
})

// Request interceptors
service.interceptors.request.use(
  (config) => {
    // Add X-Access-Token header to every request, you can add other custom headers here
    const userStore = useUserStore()
    if (userStore.token) {
      config.headers['authorization'] = userStore.token
    }
    config.headers['Content-Type'] = 'application/json;'
    return config
  },
  (error) => {
    Promise.reject(error)
  }
)

// Response interceptors
service.interceptors.response.use(
  (response) => {
    if (response.data.code === 200 || response.data.status === 200) {
      return response
    }
    // 请求业务失败统一拒绝，携带后端信息（Vue 2 版此处误引未定义的 error，属历史 bug）
    return Promise.reject(new Error(response.data.message || 'Request Error'))
  },
  (error) => {
    ElMessage({
      message: error.message,
      type: 'error',
      duration: 5 * 1000
    })
    return Promise.reject(error)
  }
)

export default service
