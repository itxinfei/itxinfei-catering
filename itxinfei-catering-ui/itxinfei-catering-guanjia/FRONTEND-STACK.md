# 前端技术栈定版与升级台账

> 全局定版真源：`D:\MyCode\部署手册-中间件与数据.md` §2.2（2026-12-02 冻结，npm registry 逐项实测）
> 本文件记录：本项目当前版本 -> 基线差距 -> 升级进度。做一半失忆时先读这份。

## 一、定版基线（全系列 Vue 3 前端唯一口径）

| 组件 | 定版 | 组件 | 定版 |
| --- | --- | --- | --- |
| vue | **3.5.46** | vue-router | **5.6.0** |
| vite | **8.4.1** | @vitejs/plugin-vue | **6.1.1** |
| pinia | **4.1.0** | typescript | **6.0.3** |
| vue-tsc | **3.3.14** | @types/node | **26.6.11** |
| element-plus | **2.14.9**（基线） | eslint | **10.16.0** |
| typescript-eslint | **8.74.0** | stylelint | **18.2.0** |
| sass | **1.108.2** | prettier | **3.10.1** |


## 二、本项目现状（itxinfei-catering-guanjia，2026-12-04 实测）

- vue 2.6.10 / vue-router 3.1.2 / vuex 3.1.1 / element-ui 2.12 / @vue/cli-service 3.11.0；43 个 .vue
- views：account / area / brand / **chart** / class / foodType / jobLevel / login / member / package / pay / shop / shopAbout / shopSet / shopTable / shopowner / 404
- **与 yunyin 高度同构**：yunyin 页面清单与 guanjia 几乎一致（仅差 chart 页）——两应用是同一套模板的实例（管卡 / 运营），重写可一份模板双实例应用，guanjia 独有 chart 页单独补

**重写方案（定版）**：
- 参照物：模板共享，一份改写两应用受益
- 目标栈：Vite 8.4.1 / Vue 3.5.46 / TS 6.0.3 / Pinia 4.1.0 / vue-router 5.6.0 / Element Plus 2.14.9
- 页面全过一遍（Options API -> `<script setup>`）；组件名/API 全过 Element UI -> Plus 差异表

## 三、重写进度（2026-12-04 guiānjiā 批 1-2 完成，d38b88b 双端同步）

- [x] 摸底与排期（本文件第二节，实测数据已落档）
- [x] 立项：迁移方案定版（class 栈 → script setup + Pinia 纵切；见 commit 0377558/d38b88b 正文）
- [x] vue-cli/webpack -> Vite 8 构建迁移（vite.config.ts / index.html / tsconfig；删 postcss.config.js 遗留）
- [x] Vuex(VuexModule 装饰器) -> Pinia setup 风格（store 两模块全迁）
- [x] 布局与登录页（App/layout 全家/Navbar/Sidebar/Breadcrumb/Hamburger/login 迁 script setup）
- [x] Element UI -> Element Plus：主题迁 EP CSS 变量、size=mini 移除、slot= 迁 EP 插槽、$message 迁 ElMessage、Form/Input 类型迁 EP
- [x] 插件替换：vue-svgicon 弃（插件与 Vite 8 不兼容）→ import.meta.glob 内联 SVG；vue-area-linkage 零页面使用直接弃；node path 迁 path-browserify
- [x] **41 个业务页迁完**（733f64f）：brand/shop/shopowner/shopAbout/member/class/foodType/package/shopTable/area/shopSet/chart/jobLevel/pay/account/login/404 + Charts 全家 + useChartResize composable
- [x] vite build 全绿（dist 75 产物）；**vue-tsc 剩 8 个 2021 存量代码宽松类型错**（历史代码口径，build 门不受影响，专项可后续清）
- [ ] 启动页冒烟验收（dev server + 关键页登录走一遍）
- [ ] yunyin 应用按同构模板复用（guānjiā 验证后照抄）
- 迁移中发现并修复的真 bug：addShop/shopTable 局部函数与 api 同名递归、addTable ruleForm getter v-model 失效、loginRules key 永远不匹配、shopSet 下标越界、request.ts 成功分支误引 error
- 排期定位：itxinfei-catering 先于 itxinfei-auth（模板同构一份改双应用，页面量小），itxinfei-auth 随后（116 页 + Avue 迁移点）

## 四、升级铁律

1. 一次一队，改完 build 验证再进下一队（跨大版本中途停 = 制造新不统一）
2. 全部精确版本号，不用 `^`/`~`
3. 升完在本文档第三节勾进度，commit message 注明批次
4. 组件库：基线统一 Element Plus，既有例外（itxinfei-housekeeping TDesign / itxinfei-callcenter antd）记档不换
