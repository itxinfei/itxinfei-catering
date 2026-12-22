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


## 二、本项目现状（itxinfei-catering-yunyin，2026-12-04 实测）

- vue 2.6.10 / vue-router 3.1.2 / vuex 3.1.1 / element-ui 2.12 / @vue/cli-service 3.11.0；38 个 .vue
- views：account / area / brand / class / foodType / jobLevel / login / member / package / pay / shop / shopAbout / shopSet / shopTable / shopowner / 404（与 guanjia 相比仅无 chart 页）
- **与 guanjia 高度同构**：同一套模板的实例（管卡 / 运营），重写一份模板双实例应用，chart 页 guanjia 独有

**重写方案（定版）**：
- 参照物：模板共享，一份改写两应用受益
- 目标栈：Vite 8.4.1 / Vue 3.5.46 / TS 6.0.3 / Pinia 4.1.0 / vue-router 5.6.0 / Element Plus 2.14.9
- 页面全过一遍（Options API -> `<script setup>`）；组件名/API 全过 Element UI -> Plus 差异表

## 三、重写进度（2026-12-04 同步自 guanjia 台账）

- guānjiā 已做（d38b88b 双端同步）：构建栈 Vite 8/Vue 3/Pinia/vue-router 5/Element Plus 2.14.9 全落；store/layout/登录页迁毕；**41 个业务页 class 栈待迁**（方案与明细见 guānjiā 台账第三节）
- yunyin 与 guānjiā 同构（差 chart 页）：guānjiā 迁完验证 build 后，yunyin 按同构模板批量复用
- [ ] yunyin 等待 guānjiā 模板验证后迁移
- 排期定位：itxinfei-catering 先于 itxinfei-auth（模板同构一份改双应用，页面量小），itxinfei-auth 随后（116 页 + Avue 迁移点）

## 四、升级铁律

1. 一次一队，改完 build 验证再进下一队（跨大版本中途停 = 制造新不统一）
2. 全部精确版本号，不用 `^`/`~`
3. 升完在本文档第三节勾进度，commit message 注明批次
4. 组件库：基线统一 Element Plus，既有例外（itxinfei-housekeeping TDesign / itxinfei-callcenter antd）记档不换
