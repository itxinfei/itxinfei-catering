# 变更日志

本文件记录每个发行版本的主要变化，格式参照 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)。

## [未发布]

暂无待发布变更。

## [3.0.1] - 2026-12-25

### 新增

- feat(analytics): 官网 canonical/og 统一为 CF Pages 根域并接入 Web Analytics
- feat(demo): 演示站统一扫码门禁与登录图形验证码
- feat(demo): microapp 支持 demo 模式构建并统一点餐分类字段
- feat(demo): 三个 Vue 端支持 demo 模式构建并修复 staff 登录 mock
- feat: 演示站补真实登录页，访问码弹窗浮在登录页之上
- feat: 演示站链接支持 ?code= 访问码自动放行（无需复制粘贴）
- feat: 官网迁移 v9 Astro 母版
- feat: 演示站首屏改为登录页，未通关前不展示后台（访问码 itxinfei）
- feat: 演示站首屏统一为公众号口令登录门禁（口令 itxinfei）
- feat(demo): 演示端统一先登录（admin/123456）
- feat: 演示页扫码识别后定位对应单据并高亮
- feat: 演示页统一支持扫码取景（有扫码入口即开摄像头）
- feat: 补四端在线演示页

### 修复

- fix: 消除 auth 私有 vue 3.5.0 副本，修复 next 各端 typecheck
- fix: 文档站数据快照备份命令去旧代号 xfcy
- fix(analytics): 修复 GitHub Pages 云统计信标未加载
- fix(catering): 修正 MD5CryptUtil 日志改写的语法错误并规范占位符
- fix(ui): 登录页桌面档改为左品牌栏 + 右登录卡，演示站首屏可辨认；演示包按新基路径重建
- fix(docs): 官网失效图片改名对齐 itxinfei-catering-workbench.png 与 og 图，修复首屏 404
- fix(demo): 演示构建基路径由 /xfcy/demo 改为 /itxinfei-catering/demo
- fix(naming): 补齐 META-INF 自动配置注册文件与残留引用中的旧包名
- fix(site): 站点基路径由 /xfcy/ 改为 /itxinfei-catering/，修复改名后 GitHub Pages 样式丢载
- fix(demo): 扫码点餐端产物禁止长缓存
- fix: 门禁脚本与二维码改短缓存，避免改版后老访客拿旧版
- fix: 门禁 SDK 缺省按演示登录页骨架渲染，杜绝后台先渲染再盖遮罩
- fix: 内部资料补 302 兜底并规范重定向前缀顺序
- fix: 首页首屏图 srcset 同步站点前缀，消除 GitHub Pages 裂图
- fix: 首页首屏图补站点前缀，GitHub Pages 镜像不再裂图
- fix: 首屏截图入库并修 _redirects 顺序
- fix: 演示站门禁改为浮在演示页上的轻模糊弹层
- fix: 修复 vite 8 下空的类型声明产物，pnpm 配置迁至工作区
- fix: Vue3+Vite8 工程 .nvmrc 由 14.21.3 修正为 24.16.0
- fix(types): 清 guanjia vue-tsc 剩余 8 处类型错；tsconfig 补 skipLibCheck
- …… 另 6 条

### 性能

- perf: 门禁二维码改为内联 data URI，去掉独立图片请求并加一次失败重试
- perf(docs): 补 Cloudflare 响应头长缓存规则

### 文档与维护

- docs: 官网与演示链接切换到 Cloudflare Pages
- chore: 补齐开源协作基建（CODEOWNERS / dependabot / 行为准则）
- docs(readme): 开头点明克隆后跑不起来是正常的，避免重复提问
- build: 加 .mvn/jvm.config 抑制 lombok 在 JDK25 的 Unsafe 弃用告警
- chore: compose 注释版本口径统一为 Spring Boot 4.0.10
- style: 字体栈统一 Noto Sans SC 优先，清理商业字体声明
- style: 全站字体改用免费可商用的思源黑体（Noto Sans SC），清除商业字体声明
- docs: 官网页脚「前端与文档」换成本仓 README 与文档目录，去除他方 jpower 外链
- chore: 升级 pnpm 12.23.0，构建脚本批准改用 workspace allowBuilds
- chore: 同步 lockfile（依赖去 ^/~ 钉版后）
- chore: 前端依赖去 ^/~，钉精确版本
- docs: 清理旧代号，初始化 SQL 与前端栈说明统一现名
- chore: 清理冗余 yarn.lock，统一保留 package-lock.json
- chore(security): SCA 依赖版本对齐（httpcore5 5.4.3 / httpclient5 5.6.3 / commons-compress 1.28.0 / poi 6.0.0 / minio 8.6.0 / guava 33.7.2-jre / commons-io 2.22.0 / commons-beanutils 1.11.0 / commons-collections 3.2.2 / httpclient 4.5.14）+ 明文凭据改环境变量注入
- docs: 补 .github issue/PR 模板（+bug/feat）
- docs: README 补接口与部署文档入口
- docs: 按九段模板统一 README 结构并核对技术栈与合规边界
- refactor: 前端工程 author 品牌化为 itxinfei
- docs: 价目表补充声明——模板参考价，非最终报价（2026-12-18）
- docs: 商业交付方案价格整体上浮 30%，年维护最低 1.5 万（2026-12-18）
- …… 另 86 条

### 其它

- security: 部署文档移除明文口令，改为引用部署手册
- 补齐演示门户页与 wms 库存看板端



## [3.0.0] - 2026-11-30

首个开源正式版。多租户餐饮 SaaS 服务端与四端前端在同一仓库交付。

### 新增

- 四个 BFF（管家 8081 / 运营 8083 / 收银 8085 / C 端 8087）+ 网关（8080）+ 五个业务域 provider（运营 / 集团 / 门店 / 订单 / 检索）+ 定时任务 + MQ 消费
- 双租户隔离：`shop_id`（集团）/ `store_id`（门店）贯穿全链路
- 挂账链路 Seata 分布式事务；已结订单反结账留痕
- 新前端工程 `itxinfei-catering-ui/next/`（pnpm monorepo，Vue 3 + TS + Vite，C 端 Taro 4）
- `deploy/` 部署工具包：compose（含 XXL-Job / Seata 可选 profile）、Nacos 配置清单与导入脚本、4 库建库脚本、29 张表 DDL、重启脚本
- 开源周边：[Wiki 四篇](docs/wiki/README.md)、项目官网（`docs/site/`）、[DESIGN.md](DESIGN.md) 设计系统、[CONTRIBUTING](CONTRIBUTING.md) / [SECURITY](SECURITY.md) / [CODE_OF_CONDUCT](CODE_OF_CONDUCT.md)、Gitee 与 GitHub 的 PR 模板

### 变更

- 技术栈升级到 Spring Boot 4.0.10 + Spring Cloud 2025.1.5 + JDK 25
- 版本号由内部序列收敛为 `v3.0.0`，作为心飞系列对外正式版的统一起点

### 已知限制

- C 端支付为开发期打桩，未接真实渠道
- 新前端逐页施工中；旧前端工程保留作视觉参考
- 表结构 DDL 需手工导入，未接入自动迁移
- 默认配置面向内网 dev/test，公网部署须替换全部默认地址与口令
