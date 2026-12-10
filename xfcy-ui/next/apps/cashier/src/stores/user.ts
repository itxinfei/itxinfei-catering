import { createUserStore } from '@itxinfei/auth'

export type { UserProfile } from '@itxinfei/auth'

/** 门店员工（收银）：登录走 POST /staff/login（shopId/loginName/password） */
export const useUserStore = createUserStore('cashier', {
  name: '陈晓',
  role: '收银员',
  shop: '心飞餐饮 · 旗舰店',
})
