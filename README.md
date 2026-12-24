<p align="center"><img src="docs/brand/banner.png" alt="心飞餐饮 · ITXINFEI DINING" width="100%"/></p>

<h1 align="center">心飞餐饮</h1>

<p align="center">
  <b>多租户餐饮 SaaS：运营中心 / 商家管家 / 触屏收银 / 扫码点餐，共用同一套门店、菜品、订单数据</b><br/>
  网关 + 7 个业务服务 + 4 端 BFF 共 12 个可启动应用，按 shop_id / store_id 两级租户字段隔离，覆盖点餐、收银、挂账、经营报表闭环
</p>

<p align="center">
  <b>GitHub Pages</b>　
  <a href="https://itxinfei.github.io/itxinfei-catering/"><b>🌐 官网</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-catering/demo/admin/"><b>🖥 后台演示</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-catering/demo/manager/"><b>🏠 门店管家</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-catering/demo/cashier/"><b>💰 收银点餐台</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-catering/demo/miniapp/"><b>🍜 扫码点餐</b></a>
</p>

<p align="center">
  <b>Cloudflare</b>　
  <a href="https://itxinfei-catering.pages.dev/"><b>🌐 官网</b></a> ·
  <a href="https://itxinfei-catering.pages.dev/demo/admin/"><b>🖥 后台演示</b></a> ·
  <a href="https://itxinfei-catering.pages.dev/demo/manager/"><b>🏠 门店管家</b></a> ·
  <a href="https://itxinfei-catering.pages.dev/demo/cashier/"><b>💰 收银点餐台</b></a> ·
  <a href="https://itxinfei-catering.pages.dev/demo/miniapp/"><b>🍜 扫码点餐</b></a>
</p>

<p align="center">
  <a href="https://gitee.com/itxinfei/itxinfei-catering" target="_blank">Gitee</a> ·
  <a href="https://github.com/itxinfei/itxinfei-catering" target="_blank">GitHub</a> ·
  <a href="https://gitee.com/itxinfei/itxinfei-catering/releases">版本发布</a>
</p>

<p align="center">
  <a href="https://gitee.com/itxinfei/itxinfei-catering/stargazers"><img src="https://gitee.com/itxinfei/itxinfei-catering/badge/star.svg?theme=gvp" alt="star"></a>
  <a href="https://gitee.com/itxinfei/itxinfei-catering/members"><img src="https://gitee.com/itxinfei/itxinfei-catering/badge/fork.svg?theme=gvp" alt="fork"></a>
</p>

<p align="center">
  <img src="docs/badges/jdk.svg" alt="Java 25"/>
  <img src="docs/badges/spring-boot.svg" alt="Spring Boot 4.0.10"/>
  <img src="docs/badges/spring-cloud.svg" alt="Spring Cloud 2025.1.5"/>
  <img src="docs/badges/spring-cloud-alibaba.svg" alt="Spring Cloud Alibaba 2025.1.0.0"/>
  <img src="docs/badges/license.svg" alt="License Apache-2.0"/>
</p>

<p align="center"><b>简体中文</b> · <a href="README.en.md">English</a></p>

<p align="center"><sub>演示站为静态 mock 数据，不对接真实后端；入口访问码 <code>itxinfei</code>（Cloudflare 与 GitHub Pages 一致），演示账号 <code>admin / 123456</code> 已预填，全部为前端模拟。完整后端需按「启动」部署 Nacos / MySQL / Redis / RabbitMQ / Elasticsearch。GitHub Pages 为备用镜像。</sub></p>

---

> **⚠️ 先说清楚：克隆下来跑不起来是正常的**
>
> 本仓库只开放源码，不含建库脚本。数据库表结构与初始化数据随商业授权 / 私有化部署交付，克隆后启动连不上数据源属于预期现象，不是文件漏传。
>
> - **只想知道长什么样** → 点上面的演示地址，静态 mock 数据，不用装任何东西。
> - **要能真跑起来** → 拿预置虚拟机镜像（数据库、缓存、注册中心、消息队列全部配好，导入即用），或走私有化交付同时获取建库脚本。
> - **只想读代码、看架构** → 完全不受影响。
>
> 联系方式见文末。

## 60 秒看懂

一套多租户餐饮 SaaS，把「平台运营 → 商家 / 门店管理 → 触屏收银 → 顾客扫码点餐」四条业务线收进同一套门店、菜品、订单、桌台数据。后端是 Spring Cloud 微服务：网关统一路由与 Sa-Token 鉴权，4 个端 BFF 对接 7 个业务 provider，MySQL 分库、Redis 共享会话、Elasticsearch 菜品检索、RabbitMQ 异步消息、Seata 支撑挂账分布式事务；前端当前主推 `itxinfei-catering-ui/next` pnpm monorepo（运营 / 管家 / 收银为 Vue 3，扫码点餐为 React + Taro 4），并保留早期的 Element Plus 与 Taro 工程。

| 你关心的事 | 心飞餐饮怎么解 |
| --- | --- |
| 平台、商家、门店、收银员、顾客权限混在一起 | 四端 BFF 分离：运营中心 / 门店管家 / 触屏收银 / 扫码点餐，按 shop_id / store_id 两级租户隔离 |
| 堂食点餐、收银、挂账、反结账流程长 | 收银端覆盖开台、点餐、加退菜、现金 / 挂账结账、换台、反结账，订单域统一落库 |
| 顾客扫码点餐与门店数据两张皮 | 扫码点餐（Taro 小程序 / H5）与 B 端共用菜品、桌台、订单数据 |
| 多租户数据串味 | 网关注入租户头，MyBatis-Plus 分库 + 租户字段隔离，Seata 保障挂账链路一致性 |
| 想先看四端界面又不想起微服务 | `docs/demo/` 五目录静态 mock（admin / manager / cashier / miniapp / assets），访问码 `itxinfei` |

> 这是一套**餐饮 SaaS 学习与二次开发工程**，不是开箱即用的生产收银系统；在线演示为静态 mock，真实支付、短信、打印与外卖对接需自行接入，见文末[边界](#边界)。

---

## 三条主线

```text
运营主线  平台运营中心(operator, Vue3, 5185) → operator-web BFF(8083) → operator provider（企业账号/字典/运营人员）
门店主线  商家管家(manager, Vue3, 5184) → enterprise-web BFF(8081) → shop/store provider（品牌门店/菜品套餐/桌台/员工/沽清/挂账/报表）
收银主线  触屏收银(cashier, Vue3, 5186) → cash-web BFF(8085) → order provider（开台/点餐/加退菜/结账/反结账）
顾客主线  扫码点餐(microapp, React+Taro4) → microapp-web BFF(8087,/microApp) → order/store provider（浏览/购物车/下单/支付）
基础主线  gateway(8080, Sa-Token/租户头) → Nacos · MySQL(4库) · Redis · ES9.5.7 · RabbitMQ · Seata · XXL-Job · RustFS
```

以上是模块职责与调用关系的梳理；Sa-Token 鉴权、租户隔离、Seata 挂账事务与 ES 检索的运行时行为未在完整中间件环境做端到端验证，见[边界](#边界)。

---

## 关键数字

| 指标 | 结果 | 口径 |
| --- | --- | --- |
| 根 Maven 模块 | **4 个一级模块** | common / gateway / service / web（根 `pom.xml` 实测，2026-12-19） |
| 启动类 | **12 个** | 1 网关 + 7 业务服务 + 4 端 BFF，与旧文档「12 个可启动应用」一致 |
| Java 源文件 | **322 个** | 不含 `target/`，2026-12-19 实测 |
| Controller / Mapper | **54 个 / 37 个** | `*Controller.java`、`*Mapper.java` 实测（MyBatis-Plus） |
| 前端工程 | **next monorepo 5 apps + 3 个早期工程** | next：operator/manager/cashier/microapp/playground + packages(api/auth/ui)；早期：guanjia(45 `.vue`)、yunyin(40 `.vue`)、weixin(Taro) |
| 在线演示端 | **4 个 + assets** | admin / manager / cashier / miniapp（`docs/demo/`） |
| 数据库脚本 | **29 张表（纯 DDL，0 条 INSERT）** | `deploy/sql/` 4 个 `V1__` 脚本：operator 3 / order 8 / shop 3 / store 15；`init.sql` 建 4 个库 |
| 技术基线 | **Boot 4.0.10 / JDK 25** | Spring Cloud 2025.1.5 · SCA 2025.1.0.0 · MyBatis-Plus 3.5.18.1 · Sa-Token 1.46.0 |
| 构建验证 | **compile 通过** | 2026-12-19 本机根工程 `mvn -DskipTests compile` EXIT=0 |

<sub>数字来自仓库源码、`pom.xml`、`package.json`、`deploy/sql/` 与本机构建统计，是工程结构统计，不是性能压测数据；演示站只证明界面，不证明后端。</sub>

---

## 为什么选它

| 差异点 | 做到什么 |
| --- | --- |
| **四端业务闭环** | 运营中心、门店管家、触屏收银、扫码点餐共用门店 / 菜品 / 订单 / 桌台数据，权限边界清晰 |
| **真实微服务分层** | 网关 → 端 BFF（web）→ 业务 provider（service）→ MySQL / Redis / ES / RabbitMQ，领域按 operator / shop / store / order / es / job / mq 拆分 |
| **多租户与安全** | 网关统一路由 + Sa-Token 鉴权（`Authorization` 头）+ 租户头注入，MyBatis-Plus 分库与 shop_id / store_id 两级隔离 |
| **餐饮特色能力** | 开台点餐、加菜退菜、现金 / 挂账结账、换台、反结账、沽清、桌台区域、员工权限、经营报表 |
| **中间件齐全** | Nacos 3.3.1、MySQL 8.4.13、Redis 8.10.3、RabbitMQ 4.4.1、Elasticsearch 9.5.7 + Kibana、RustFS（S3 兼容对象存储），可选 XXL-Job / Seata profile |
| **前端双技术栈** | 运营 / 管家 / 收银为 Vue 3.5 + Vite 8 + Element Plus 风格组件库（`@itxinfei/ui`），扫码点餐为 React 18 + Taro 4 多端 |
| **可演示可部署** | `docs/demo/` 四端静态 mock，`deploy/docker-compose.yml` 一键起中间件，`deploy/nacos/import.ps1` 导入配置 |
| **文档与商业方案** | `docs/模块与接口.md`、`docs/需求分析与技术选型.md`、`docs/MIDDLEWARE_DEPLOYMENT.md`、`docs/BUSINESS.md` 与 `docs/paid/` 商业方案 |

<details>
<summary>展开：四端与 BFF 对应关系</summary>

| 端 | 使用者 | 干什么 | 前端位置 | BFF / 端口 |
| --- | --- | --- | --- | --- |
| 平台运营中心 | 平台运营方 | 企业账号开通 / 编辑 / 停用 / 回收站、字典、运营人员 | `itxinfei-catering-ui/next/apps/operator`（Vue3，5185） | `operator-web`（8083） |
| 商家管家 | 集团管理员 / 门店经理 | 品牌门店、菜品套餐、桌台区域、员工权限、沽清、挂账、经营报表 | `next/apps/manager`（Vue3，5184） | `enterprise-web`（8081） |
| 触屏收银 | 门店收银员 | 开台、点餐、加菜退菜、现金 / 挂账结账、换台、反结账 | `next/apps/cashier`（Vue3，5186） | `cash-web`（8085） |
| 扫码点餐 | 顾客 | 微信扫码进店、分类菜品、购物车下单、支付 | `next/apps/microapp`（React + Taro 4） | `microapp-web`（8087，`/microApp`） |

切端逻辑：运营方管准入，集团 / 店长管自己的店，收银员管台面，顾客管自己那一单；B 端三端与 C 端共用同一套门店、菜品、订单、桌台数据。

</details>

---

## 界面

> ⚠️ 以下为仓库自带静态演示站 `docs/demo/` 的 **mock 截图**（2026-12 整理），数据全为前端假数据，**不对接真实后端、非 192.168.20.88 运行环境**；真实菜品、订单与支付需后端部署后替换。

<table>
<tr>
<td align="center" width="50%">
  <img src="docs/screenshots/site-manager.png" alt="门店管家" width="100%" style="border:1px solid #e5e7eb;border-radius:6px;"/>
  <br/><sub><b>门店管家</b> · 经营与门店管理（mock）</sub>
</td>
<td align="center" width="50%">
  <img src="docs/screenshots/site-cashier.png" alt="触屏收银" width="100%" style="border:1px solid #e5e7eb;border-radius:6px;"/>
  <br/><sub><b>触屏收银</b> · 点餐结账台（mock）</sub>
</td>
</tr>
<tr>
<td align="center" width="50%">
  <img src="docs/screenshots/site-microapp-menu.png" alt="扫码点餐菜单" width="100%" style="border:1px solid #e5e7eb;border-radius:6px;"/>
  <br/><sub><b>扫码点餐</b> · 顾客端菜单（mock）</sub>
</td>
<td align="center" width="50%">
  <img src="docs/screenshots/demo-miniapp.png" alt="小程序演示" width="100%" style="border:1px solid #e5e7eb;border-radius:6px;"/>
  <br/><sub><b>小程序演示</b> · Taro 多端静态演示</sub>
</td>
</tr>
</table>

完整可点界面见[在线演示](https://itxinfei-catering.pages.dev/demo/)（admin / manager / cashier / miniapp 四端）。

---

## 架构

```text
接入层   运营 operator(Vue3,5185) · 管家 manager(Vue3,5184) · 收银 cashier(Vue3,5186) · 扫码 microapp(React+Taro4)
网关层   itxinfei-catering-gateway(8080)：路由 · CORS · Sa-Token 校验 · 租户上下文注入
BFF 层   operator-web(8083) · enterprise-web(8081) · cash-web(8085) · microapp-web(8087,/microApp)
业务层   operator · shop · store · order · es · service-job(XXL-Job) · service-mq(RabbitMQ)
支撑层   Nacos 3.3.1 · Redis（共享会话）· MyBatis-Plus（分库/租户）· Seata（挂账事务）· ES 9.5.7（菜品检索）· RustFS（对象存储）
数据层   MySQL 8.4.13（init.sql 建 4 库 + 29 张 V1 表）· RabbitMQ 4.4.1 · Elasticsearch 9.5.7
```

调用分层：客户端 → `itxinfei-catering-gateway`（8080）→ 各端 BFF（`itxinfei-catering-web`）→ 业务 provider（`itxinfei-catering-service`）→ MySQL / Redis / ES / RabbitMQ。

<details>
<summary>展开：模块职责与端口口径</summary>

### 后端模块

| 模块 | 职责 |
| --- | --- |
| `itxinfei-catering-common` | 公共工具与基础组件 |
| `itxinfei-catering-gateway` | API 网关：路由、CORS、Sa-Token 校验、租户上下文注入（8080） |
| `itxinfei-catering-service`（父工程） | 微服务业务层，含 service-common 与各域 provider |
| `operator` / `operator-api` | 运营域：企业账号、字典、运营人员 |
| `shop` / `shop-api` | 集团域：品牌、门店 |
| `store` / `store-api` | 门店域：菜品、套餐、桌台、员工、沽清、挂账、报表 |
| `order` / `order-api` | 订单域：开台、点餐、结账、反结账（9992） |
| `es` / `es-api` | 菜品检索（Elasticsearch，端口由 Nacos 下发） |
| `service-job` | 定时任务（XXL-Job，8001） |
| `service-mq` | 消息消费（RabbitMQ，8089） |
| `itxinfei-catering-web`（父工程） | BFF 表现层：operator/enterprise/cash/microapp 四端 |

### 本地 `application.yml` 实测端口

| 服务 | 端口 | 服务 | 端口 |
| --- | --- | --- | --- |
| gateway | 8080 | order provider | 9992 |
| store provider | 9991 | service-job | 8001 |
| service-mq | 8089 | enterprise-web | 8081 |
| operator-web | 8083 | cash-web | 8085 |
| microapp-web | 8087 | operator / shop / es provider | 由 Nacos 配置下发 |

> 网关统一入口为 8080；`operator`、`shop`、`es` 三个 provider 的 `application.yml` 未显式声明 `server.port`，实际端口以 Nacos 配置集与启动日志为准。

</details>

---

## 技术栈

| 层 | 选型（版本以 `pom.xml` / `package.json` / compose 实测为准） |
| --- | --- |
| 基础框架 | JDK 25 · Spring Boot **4.0.10** · Spring Cloud **2025.1.5** · Spring Cloud Alibaba **2025.1.0.0** |
| 注册配置 / 网关 | Nacos 3.3.1 · Spring Cloud Gateway |
| 认证 / 租户 | **Sa-Token 1.46.0**（`Authorization` 头）· 网关租户头注入 · Redis 共享会话 |
| 持久层 / 搜索 | MyBatis-Plus 3.5.18.1（分库 + 租户字段）· MySQL 8.4.13 · Elasticsearch 9.5.7 + Kibana 9.5.7 |
| 消息 / 事务 / 任务 | RabbitMQ 4.4.1-management · Seata 2.6.0（挂账链路，可选 profile）· XXL-Job 3.5（可选 profile） |
| 对象存储 | RustFS（S3 兼容，compose 服务名仍为 `minio`，镜像 `rustfs/rustfs@sha256:ee717072…`，控制台 9009） |
| 工具 / 文档 | springdoc-openapi 3.2.1 · FastJSON2 2.0.66 · EasyExcel 4.0.3 |
| B 端前端 | Vue 3.5.46 · Vite 8.4.1 · TypeScript · Pinia 4.1.0 · vue-router 5.6.0 · `@itxinfei/ui` / `@itxinfei/api`（workspace） |
| C 端前端 | React 18.3.1 · Taro 4.3.3（微信小程序 / H5 多端） |
| 早期前端 | `itxinfei-catering-admin`（guanjia，Vue3 + Element Plus，45 `.vue`）· `itxinfei-catering-ops`（yunyin，40 `.vue`）· `itxinfei-catering-weixin`（Taro 多端） |
| 构建 / 部署 | Maven 多模块 · pnpm workspace（Node 24.16.0，包管理器版本以 `next/package.json` 的 `packageManager` 为准）· Docker Compose · GitHub Actions（仅 `deploy-cf-pages.yml` 官网部署） |

<sub>版本取自根 / 各模块 `pom.xml`、`itxinfei-catering-ui/next/package.json` 与 `deploy/docker-compose.yml`（2026-12-19 实测）；旧版 README 技术栈表中的「Vite 6」与当前 `next` 实测 Vite 8.4.1 不一致，以实测为准。</sub>

---

## 启动

**前置环境**：JDK 25、Maven 3.9+、Node 24.16.0（根 `.nvmrc` 已固化）、pnpm（`next` monorepo 使用 workspace）、Docker / Docker Compose（起中间件）。

**第 1 步：启动中间件（Docker Compose）。**

```powershell
docker compose -f deploy/docker-compose.yml up -d
# Nacos 3.3.1 / MySQL 8.4.13 / Redis 8.10.3 / RabbitMQ 4.4.1 / Elasticsearch 9.5.7 / Kibana / RustFS
pwsh deploy/nacos/import.ps1
```

可选中间件（XXL-Job Admin、Seata）：

```powershell
docker compose -f deploy/docker-compose.yml -f deploy/docker-compose.optional.yml --profile xxljob up -d
docker compose -f deploy/docker-compose.yml -f deploy/docker-compose.optional.yml --profile seata  up -d
```

**第 2 步：初始化数据库。** 先执行 [`deploy/sql/init.sql`](deploy/sql/init.sql) 建 4 个业务库，再按顺序导入 [`deploy/sql/`](deploy/sql/) 下的 `V1__itxinfei_catering_*.sql`（共 29 张表，纯 DDL、无种子数据，需手工导入，未接入 Flyway 自动迁移）：

```powershell
mysql -uroot -p < deploy/sql/init.sql
# 再按 operator → shop → store → order 顺序导入对应 V1 脚本（具体库名以 init.sql 与脚本 USE 语句为准）
```

**第 3 步：启动后端。** 应用 `application.yml` 默认连内网 Nacos（`192.168.20.88:8848`），本地需覆盖地址后再启动：

```powershell
$env:SPRING_CLOUD_NACOS_DISCOVERY_SERVERADDR = "127.0.0.1:8848"
$env:SPRING_CLOUD_NACOS_CONFIG_SERVERADDR    = "127.0.0.1:8848"
# 然后启动 gateway / 各 web BFF / 各 provider（IDE 运行 *Application，或 mvn -pl <module> spring-boot:run）
```

2026-12-19 本机根工程 `mvn -DskipTests compile` **EXIT=0**。冒烟顺序与验证点见 [`deploy/README.md`](deploy/README.md)；Nacos 配置集由 `deploy/nacos/import.ps1` 导入，数据源、Redis、RabbitMQ、ES 与 RustFS 地址在 Nacos 配置中按本地环境修改。

**第 4 步：启动前端（next monorepo）。**

```bash
cd itxinfei-catering-ui/next
pnpm install
pnpm dev                 # 启动全部应用；也可 pnpm --filter @itxinfei/manager dev 单独起一端
# manager 5184 · cashier 5186 · operator 5185（microapp 端口以其 vite/Taro 配置为准）
```

> 早期前端工程（`itxinfei-catering-guanjia` / `itxinfei-catering-yunyin` / `itxinfei-catering-weixin`）仍在仓内，当前主推 `next` monorepo；如需运行旧工程，进入对应目录 `npm install && npm run dev`。

**配置替换提醒：** Nacos 地址 / 命名空间、MySQL / Redis / RabbitMQ / ES / RustFS 口令、Sa-Token 密钥与租户头均为开发默认值，部署必须替换；不要把真实密钥提交进仓库，开发默认口令不得直接用于生产。

**只想看界面、不起后端：** 直接访问[在线演示](https://itxinfei-catering.pages.dev/demo/)，入口访问码 `itxinfei`（Cloudflare 与 GitHub Pages 一致），admin / manager / cashier / miniapp 均为 `admin / 123456` 已预填，直接点「登录」即可（静态演示不校验密码），所有写操作只在前端模拟。

> 以上步骤依据 `pom.xml`、各服务 `application.yml`、`deploy/docker-compose.yml`、`deploy/sql/`、`deploy/nacos/` 与 `next/package.json` 整理；Nacos 配置集内容、各 provider 端口与 microapp 开发端口以实际配置 / 启动日志为准。

---

## 文档与资源

| 内容 | 位置 |
| --- | --- |
| 在线演示（admin / manager / cashier / miniapp） | [`docs/demo/`](docs/demo/) |
| 界面截图（4 张） | [`docs/screenshots/`](docs/screenshots/) |
| 运营工作台图 | [`docs/itxinfei-catering-workbench.png`](docs/itxinfei-catering-workbench.png) |
| 模块与接口说明 | [`docs/模块与接口.md`](docs/模块与接口.md) |
| 需求分析与技术选型 | [`docs/需求分析与技术选型.md`](docs/需求分析与技术选型.md) |
| 中间件部署说明 | [`docs/MIDDLEWARE_DEPLOYMENT.md`](docs/MIDDLEWARE_DEPLOYMENT.md) |
| 业务说明 | [`docs/BUSINESS.md`](docs/BUSINESS.md) · [`docs/requirements.md`](docs/requirements.md) |
| 自研文档站（GFM 查看器） | [`docs/api.html`](docs/api.html) · [`docs/doc.html`](docs/doc.html) |
| 官网静态产物（Astro 构建） | [`docs/index.html`](docs/index.html)（源码在 Astro 母版工程，勿手改构建产物） |
| 部署编排与 SQL | [`deploy/docker-compose.yml`](deploy/docker-compose.yml) · [`deploy/docker-compose.optional.yml`](deploy/docker-compose.optional.yml) · [`deploy/sql/`](deploy/sql/) · [`deploy/nacos/import.ps1`](deploy/nacos/import.ps1) · [`deploy/README.md`](deploy/README.md) |
| 前端 monorepo | [`itxinfei-catering-ui/next/`](itxinfei-catering-ui/next/) |
| 商业交付方案 | [在线查看方案](docs/paid/商业交付方案-catering.md) · [Word 版](docs/paid/商业交付方案-catering.docx) |
| 贡献 / 设计 / 变更 | [`CONTRIBUTING.md`](CONTRIBUTING.md) · [`DESIGN.md`](DESIGN.md) · [`CHANGELOG.md`](CHANGELOG.md) · [`PRODUCT.md`](PRODUCT.md) |
| 公众号二维码 | [`docs/心飞为你飞.jpg`](docs/心飞为你飞.jpg) |
| 开源协议 | [`LICENSE`](LICENSE)（Apache-2.0） |
| 英文 README | [`README.en.md`](README.en.md) |

---

- [02-部署与运维.md](docs/wiki/02-部署与运维.md)

## 边界

诚实说清楚，免得你踩坑：

- **教学 / 二次开发工程，非开箱即用生产收银系统**：`docs/demo/` 四端为静态 mock，不连网关与 provider，不能验证真实点餐、收银、挂账、支付与打印；未做生产级压测与安全审计。
- **数据库为纯 DDL、无种子数据**：`deploy/sql/` 4 个 `V1__` 脚本共 29 张表、0 条 INSERT，`init.sql` 仅建库；导入后需自行准备账号、门店、菜品与字典数据，且未接入 Flyway 自动迁移（尽管文件名带 `V1__` 前缀），需手工按顺序导入。
- **默认连内网 Nacos**：各服务 `application.yml` 默认指向 `192.168.20.88:8848`，本地开发必须用环境变量覆盖为 `127.0.0.1:8848` 并先导入 `deploy/nacos/import.ps1` 配置；`operator` / `shop` / `es` 三个 provider 端口由 Nacos 下发，仓库内无本地端口。
- **中间件依赖较重**：完整运行需 Nacos、MySQL、Redis、RabbitMQ、Elasticsearch + Kibana、RustFS；Seata 与 XXL-Job 为可选 profile。compose 中对象存储服务名仍叫 `minio`，实际镜像已是 RustFS（S3 兼容），排障时不要被服务名误导。
- **前端新旧并存**：当前主推 `itxinfei-catering-ui/next` pnpm monorepo（Vue3 三端 + React/Taro 扫码端）；`itxinfei-catering-guanjia`、`itxinfei-catering-yunyin`、`itxinfei-catering-weixin` 为早期工程，维护状态与依赖版本以仓库为准，不要把两套前端的端口 / 代理混为一谈。
- **支付与外部能力需自行接入**：扫码点餐的真实微信 / 支付宝支付、小票打印、外卖平台对接、短信与对象存储凭据未在开源骨架中完整提供；挂账分布式事务（Seata）、ES 菜品检索与 RabbitMQ 异步消息需在完整中间件环境验证。
- **多租户隔离需持续验证**：shop_id / store_id 两级隔离与网关租户头注入是设计与代码层面的实现，跨租户越权、租户头伪造与数据权限边界需在安全测试中确认，不能仅凭字段存在认定安全。
- **截图与演示口径**：`docs/screenshots/` 为 2026-12 静态演示整理，`docs/demo/` 为 mock 数据，均非 192.168.20.88 运行环境；GitHub Actions 仅部署官网（`deploy-cf-pages.yml`），无后端编译 CI。

---

## 开源版与商业交付

本仓源码以 **Apache-2.0** 协议开源（见 [`LICENSE`](LICENSE)），可自由学习、修改与商用，但需保留版权声明与许可文件。仓库附带商业交付方案：[在线查看方案](docs/paid/商业交付方案-catering.md)　|　[下载 Word 版](docs/paid/商业交付方案-catering.docx)。

| 项目 | 开源版（本仓库） | 商业交付 |
| --- | --- | --- |
| 四端前端 | 运营 / 管家 / 收银 / 扫码点餐源码 + 静态 demo | 品牌化、收银硬件适配、小程序 / APP 定制 |
| 微服务后端 | 网关 + 7 provider + 4 BFF 骨架与 29 表 DDL | 点餐 / 收银 / 挂账 / 报表业务跑通与联调 |
| 支付与打印 | 未接真实支付 | 微信 / 支付宝、聚合支付、小票与厨打对接 |
| 部署 | Docker Compose 中间件 + 本地启动说明 | Nacos / MySQL / Redis / ES / RustFS 编排与 Nginx 部署 |
| 多租户 | shop_id / store_id 隔离骨架 | 多租户运营、计费、配额与平台审计定制 |
| 运维 | 自行维护 | 压测、监控、备份、升级与按年维护 |

常见合作方式：私有化部署、餐饮业务流程定制、收银硬件与支付对接、多租户 SaaS 落地与按年维护。报价按门店规模、端数量与对接范围算，不按仓库算；咨询写明「catering 商业咨询」，说清门店数、是否已有收银硬件 / 支付资质与部署环境，我按此出方案与报价。

## 授权与联系

本项目基于 [Apache License 2.0](LICENSE) 开源，详见 [`LICENSE`](LICENSE)；商业定制与私有化交付请邮件联系。

- 邮箱：[itxinfei@gmail.com](mailto:itxinfei@gmail.com)
- QQ：747011882 · QQ 群：[661543188](https://qm.qq.com/cgi-bin/qm/qr?k=gNgch-wCkfUu-QbI7DZSudrax2BN7vY0)
- 微信公众号：心飞为你飞（扫码关注）

<p align="center"><img src="docs/心飞为你飞.jpg" alt="心飞为你飞 公众号二维码" width="150"/></p>

- Gitee：[gitee.com/itxinfei/itxinfei-catering](https://gitee.com/itxinfei/itxinfei-catering)
- GitHub：[github.com/itxinfei/itxinfei-catering](https://github.com/itxinfei/itxinfei-catering)

---

## FAQ

**`next` monorepo 和 `itxinfei-catering-guanjia/yunyin/weixin` 是什么关系？**
`itxinfei-catering-ui/next` 是当前主推的 pnpm workspace（operator / manager / cashier 为 Vue 3，microapp 为 React + Taro 4，共享 `@itxinfei/ui`、`@itxinfei/api`）；`guanjia`（包名 `itxinfei-catering-admin`）、`yunyin`（`itxinfei-catering-ops`）、`weixin`（Taro 多端）是早期前端工程，仍在仓内但不是当前主线，新功能优先在 `next` 中开发。

**扫码点餐端为什么是 React + Taro，而其他三端是 Vue？**
`next/apps/microapp` 面向微信小程序 / H5 多端，采用 React 18 + Taro 4.3.3；运营 / 管家 / 收银是 B 端后台与触屏台，采用 Vue 3.5 + Vite 8。两者通过 `@itxinfei/api` 与同一套 BFF / 后端契约对接。

**为什么 SQL 脚本只有表结构、没有数据？**
`deploy/sql/` 的 4 个 `V1__` 脚本共 29 张表、0 条 INSERT，`init.sql` 只负责建库；初始账号、门店、菜品与字典数据需自行准备或从内网交付物获取。文件名虽带 `V1__` 前缀，但当前未接入 Flyway 自动迁移，需手工按 operator → shop → store → order 顺序导入。

**后端启动为什么报连不上 192.168.20.88 的 Nacos？**
各服务 `application.yml` 默认 Nacos 地址是内网运行环境 `192.168.20.88:8848`。本地开发需设置 `SPRING_CLOUD_NACOS_DISCOVERY_SERVERADDR` 与 `SPRING_CLOUD_NACOS_CONFIG_SERVERADDR` 为 `127.0.0.1:8848`，并先用 `deploy/nacos/import.ps1` 导入配置集。

**docker-compose 里的 `minio` 服务是不是 MinIO？**
服务名保留为 `minio`，但镜像已替换为 RustFS（`docker.1ms.run/rustfs/rustfs@sha256:ee717072…`，S3 兼容，控制台 9009）；排障时按 RustFS 处理，桶名与 S3 端口不变。

**四端分别对应哪些 BFF 和端口？**
运营中心 operator-web（8083）、商家管家 enterprise-web（8081）、触屏收银 cash-web（8085）、扫码点餐 microapp-web（8087，`/microApp`）；统一经网关 8080 路由，业务 provider 端口见「架构」展开表。

**多租户隔离是怎么做的？**
网关统一注入租户上下文并做 Sa-Token 鉴权，MyBatis-Plus 按 shop_id / store_id 两级字段隔离，Redis 共享会话；但跨租户越权与租户头伪造需在安全测试中验证，不能仅依赖字段存在。

**这套系统能直接用于真实餐饮门店吗？**
它是学习与二次开发工程，覆盖四端业务骨架与微服务分层，但真实支付、小票 / 厨打打印、外卖对接、短信、生产部署与安全压测需自行补齐；生产使用前请完成端到端验收与合规评估。

---

## 参与贡献

Issue 与 PR 都欢迎，方向先在 Issue 里聊清楚再动手。主分支统一为 `master`（不使用 `main`）；提交信息遵循 Conventional Commits（`type(scope): 中文简述`）。后端改动后在根目录执行 `mvn -DskipTests clean compile`（或按模块 `-pl <module> -am package`），前端改动在 `itxinfei-catering-ui/next` 执行 `pnpm install && pnpm build`。详见 [`CONTRIBUTING.md`](CONTRIBUTING.md)。

---

<p align="center"><sub>心飞餐饮 · JDK 25 · Spring Boot 4.0.10 · Spring Cloud 2025.1.5 · MyBatis-Plus 3.5.18.1 · Apache-2.0</sub></p>