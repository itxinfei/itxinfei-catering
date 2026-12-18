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
  <a href="https://github.com/itxinfei/itxinfei-catering" target="_blank">GitHub</a>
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

<p align="center"><sub>演示站为静态 mock 数据，不对接真实后端；入口访问码 <code>itxinfei</code>（Cloudflare 与 GitHub Pages 一致），演示账号 <code>admin / 123456</code> 已预填，全部为前端模拟。GitHub Pages 为备用镜像。</sub></p>

<p align="center">
  <a href="#一这是什么">这是什么</a> ·
  <a href="#二四个端">四个端</a> ·
  <a href="#三业务流程">业务流程</a> ·
  <a href="#四技术架构">技术架构</a> ·
  <a href="#五界面与原型">界面与原型</a> ·
  <a href="#六本地起步">本地起步</a> ·
  <a href="#七相关链接">相关链接</a> ·
  <a href="https://itxinfei.github.io/itxinfei-catering/">项目官网</a>
</p>

---

## 一、这是什么

「心飞餐饮」是一套面向餐饮行业的多租户 SaaS：集团或单店在同一套系统内完成 **点餐 → 收银 → 挂账 → 经营报表** 的闭环，靠 `shop_id`（集团）/ `store_id`（门店）双租户字段隔离数据。

早期技术栈（Spring Boot 2.1.6 + Spring Cloud Greenwich.SR2，2019 年前后）已整体升级：当前是 Spring Boot 4.0.10 + JDK 25 + Spring Cloud 2025.1.5 微服务，模块统一 `itxinfei-catering-*` 命名（包名沿用 `com.itxinfei.catering`）；前端在 `itxinfei-catering-ui/next/` 以 pnpm monorepo 重写，按 [DESIGN.md](DESIGN.md) 的设计规范落地。项目处于活跃开发阶段：后端五个业务域 + 四端 BFF 已跑通核心链路，前端逐页推进中。

### 痛点与解法

| 你关心的 | 这套怎么解 |
|---|---|
| 集团和门店数据混在一起，总部看不到单店账 | `shop_id` / `store_id` 双租户字段隔离，集团与门店各看各的 |
| 点餐、收银、挂账、报表各一套，对不上 | 同一套系统走完点餐→收银→挂账→经营报表闭环 |
| 收银员、店长、顾客权限混用 | 运营管准入、店长管店、收银管台面、顾客管自己那一单，边界清楚 |
| 多租户共享库担心串数据 | Sa-Token 认证 + 租户头注入，网关统一收口校验 |

## 二、四个端

| 端 | 谁在用 | 干什么 | 代码位置 |
|---|---|---|---|
| 平台运营中心 | 平台运营方 | 企业账号开通/编辑/停用/回收站、字典、运营人员 | 前端 `itxinfei-catering-ui/next/apps/operator` · BFF `operator-web`（8083） |
| 商家管家 | 集团管理员 / 门店经理 | 品牌与门店、菜品套餐、桌台区域、员工权限、沽清、挂账、经营报表 | 前端 `itxinfei-catering-ui/next/apps/manager` · BFF `enterprise-web`（8081） |
| 触屏收银 | 门店收银员 | 开台、点餐、加菜退菜、现金/挂账结账、换台、反结账 | 前端 `itxinfei-catering-ui/next/apps/cashier` · BFF `cash-web`（8085） |
| 扫码点餐 | 顾客 | 微信扫码进店，浏览分类菜品、购物车下单、支付 | 前端 `itxinfei-catering-ui/next/apps/microapp`（Taro 4 → 小程序/H5）· BFF `microapp-web`（8087，`/microApp`） |

切端逻辑：运营方管准入，集团/店长管自己的店，收银员管台面，顾客管自己那一单 —— 权限边界清楚，互不越界。B 端三端与 C 端共用同一套门店、菜品、订单、桌台数据。

## 三、业务流程

### 1、入驻开通

运营人员在运营中心开通企业账号（8 位随机 `shopId` + 6 位随机密码，经 RabbitMQ 异步短信下发）→ 试用 7 天，到期可转正式/续费 → 企业登录管家端维护品牌、门店、门店经理、菜品分类/菜品/套餐、桌台区域、员工与权限。

### 2、堂食主线（收银端）

开台（`POST /table/log/open`）→ 点餐（`POST /order/add`）→ 加菜（同端点带 `orderId`）/ 退菜（`POST /order/returnDish`）→ 结账：现金 `POST /order/pay` 或挂账 `POST /order/pay/credit`（Seata 分布式事务，同步累加挂账主体额度）→ 桌台自动清空。已结订单可走反结账（`POST /order/reverse`）回退为未付并留痕；挂账后续在管家端还款（`POST /credit/repayment`）。

### 3、顾客扫码点餐

扫桌上二维码进入门店页 → 按分类/搜索（ES）浏览菜品与套餐 → 购物车下单（复用 `/order/add`）→ 支付（开发期打桩）。

> 状态机、金额分单位、租户隔离等细则见 [docs/BUSINESS.md](docs/BUSINESS.md)，需求全量清单见 [docs/requirements.md](docs/requirements.md)。

## 四、技术架构

Spring Cloud 微服务：Nacos 注册与配置中心，网关统一路由 + Sa-Token 认证（token 走 `Authorization` 头）+ 租户头注入，Redis 共享会话，MyBatis-Plus 分库，Seata 分布式事务（挂账链路），Elasticsearch 菜品检索，RabbitMQ 异步消息（如开通短信）。

调用分层：客户端 → `itxinfei-catering-gateway`（8080）→ 各端 BFF（`itxinfei-catering-web`）→ 业务 provider（`itxinfei-catering-service`）→ MySQL / Redis / ES / RabbitMQ。

**核心技术栈**（主版本以根 `pom.xml`、`itxinfei-catering-ui/next/package.json` 与 `deploy/docker-compose.yml` 为准）：

| 层次 | 选型 |
| --- | --- |
| 基础框架 | JDK 25、Spring Boot 4.0.10、Spring Cloud 2025.1.5、Spring Cloud Alibaba 2025.1.0.0 |
| 注册配置 / 网关 | Nacos 3.3.1、Spring Cloud Gateway |
| 持久层 / 搜索 | MyBatis-Plus 3.5.18.1、MySQL 8.4.13、Redis 8.10.3、Elasticsearch 9.5.7 |
| 消息 / 事务 / 任务 | RabbitMQ 4.4.1、Seata 2.6.0、XXL-Job 3.5 |
| 安全 / 工具 | Sa-Token 1.46.0、springdoc-openapi 3.2.1、FastJSON2 2.0.66、EasyExcel 4.0.3 |
| 前端 | Vue 3、TypeScript 5、Vite 6、Taro 4（微信小程序）、pnpm 10 / Node 24.16.0 |

| 模块 | 职责 |
|---|---|
| `itxinfei-catering-common` | 公共工具与基础组件 |
| `itxinfei-catering-gateway` | API 网关：路由、CORS、Sa-Token 校验、租户上下文注入 |
| `itxinfei-catering-service`（父工程） | 微服务业务层 |
| `itxinfei-catering-service-common` | 服务层公共依赖 |
| `itxinfei-catering-operator` / `itxinfei-catering-operator-api` | 运营域：企业账号、字典、运营人员 |
| `itxinfei-catering-shop` / `itxinfei-catering-shop-api` | 集团域：品牌、门店 |
| `itxinfei-catering-store` / `itxinfei-catering-store-api` | 门店域：菜品、套餐、桌台、员工、沽清、挂账、报表 |
| `itxinfei-catering-order` / `itxinfei-catering-order-api` | 订单域：开台、点餐、结账、反结账 |
| `itxinfei-catering-es` / `itxinfei-catering-es-api` | 菜品检索（Elasticsearch） |
| `itxinfei-catering-service-job` | 定时任务（XXL-Job） |
| `itxinfei-catering-service-mq` | 消息消费（RabbitMQ） |
| `itxinfei-catering-web`（父工程） | BFF 表现层 |
| `itxinfei-catering-enterprise-web` | 管家端 BFF（8081） |
| `itxinfei-catering-operator-web` | 运营中心 BFF（8083） |
| `itxinfei-catering-cash-web` | 收银端 BFF（8085） |
| `itxinfei-catering-microapp-web` | C 端 BFF（8087，context-path `/microApp`，独立 StpLogic） |
| `itxinfei-catering-web-common` | 表现层公共依赖 |

## 关键数字

以下来自上面的模块表与 README 中锁定的版本/端口，是工程结构与版本统计，不是性能压测数据：

- **4 个端**：平台运营中心、商家管家、触屏收银、扫码点餐，共用同一套门店 / 菜品 / 订单 / 桌台数据
- **5 个业务域**：运营、集团、门店、订单、检索，各有独立 service + api 模块
- **4 个 BFF 端口**：8081（管家）、8083（运营）、8085（收银）、8087（C 端），网关 8080 统一收口
- **Spring Boot 4.0.10 / JDK 25 / Spring Cloud 2025.1.5**，从 2019 年的 Boot 2.1.6 整体升级而来

## 五、界面与原型

- **高保真静态原型**：[docs/ui/](docs/ui/) 下 8 个页面（管家端 manager / 运营中心 operator / 收银端 cashier / C 端 microapp），纯 HTML 可直接用浏览器打开。
- **设计系统**：[DESIGN.md](DESIGN.md)（视觉方向：品类标准）+ `itxinfei-catering-ui/next/packages/ui`（@itxinfei/ui 组件库、tokens 与状态语义）。
- **新前端工程**：`itxinfei-catering-ui/next/`（pnpm monorepo：`apps/` 五应用 + `packages/` ui、api、auth）。
- 旧工程 `itxinfei-catering-ui/itxinfei-catering-guanjia`、`itxinfei-catering-yunyin`、`itxinfei-catering-weixin`、`itxinfei-catering-diancan` 保留作视觉与交互参考，不再是现状。

## 六、本地起步

### 1、中间件（Docker Compose）

```powershell
docker compose -f deploy/docker-compose.yml up -d     # Nacos 3.3.1 / MySQL 8.4.13 / Redis 8.10.3 / RabbitMQ 4.4.1 / Elasticsearch 9.5.7
pwsh deploy/nacos/import.ps1                          # 导入 Nacos 配置清单
```

可选中间件（XXL-Job Admin、Seata）：

```powershell
docker compose -f deploy/docker-compose.yml -f deploy/docker-compose.optional.yml --profile xxljob up -d
docker compose -f deploy/docker-compose.yml -f deploy/docker-compose.optional.yml --profile seata  up -d
```

库表：先执行 [deploy/sql/init.sql](deploy/sql/init.sql) 建 4 个业务库，再按顺序导入 [deploy/sql/](deploy/sql/) 下的 `V1__itxinfei_catering_*.sql`（29 张表 + 视图，需手工导入，未接入自动迁移）。

### 2、后端

应用 `application.yml` 默认连内网 Nacos（192.168.20.88:8848），本地需覆盖地址后再启动：

```powershell
$env:SPRING_CLOUD_NACOS_DISCOVERY_SERVERADDR = "127.0.0.1:8848"
$env:SPRING_CLOUD_NACOS_CONFIG_SERVERADDR    = "127.0.0.1:8848"
# 然后启动 gateway / 各 web / 各 provider（IDE 或 mvn spring-boot:run）
```

环境要求：JDK 25 + Maven。冒烟顺序与验证点见 [deploy/README.md](deploy/README.md)。

### 3、前端

```bash
cd itxinfei-catering-ui/next
pnpm install
pnpm dev        # 全部应用；也可 pnpm --filter @itxinfei/manager dev 单独起一端
```

环境要求：Node 24.16.0（`.nvmrc`）+ pnpm 10（`packageManager`，见 `itxinfei-catering-ui/next/package.json`）。

## 七、相关链接

- 代码仓库：<https://gitee.com/itxinfei/itxinfei-catering>（前后端同仓，前端在 `itxinfei-catering-ui/`）

![公众号](docs/心飞为你飞.jpg)

QQ 群 661543188 ｜ 邮箱 itxinfei@gmail.com

---

仓库：[gitee.com/itxinfei/itxinfei-catering](https://gitee.com/itxinfei/itxinfei-catering)　·　[github.com/itxinfei/itxinfei-catering](https://github.com/itxinfei/itxinfei-catering)<br>
官网：[itxinfei.github.io/itxinfei-catering](https://itxinfei.github.io/itxinfei-catering/)　·　[itxinfei-catering.pages.dev](https://itxinfei-catering.pages.dev/)

## 界面截图

> 前三张取自仓库既有界面截图（原 `docs/site/shots/`，已归档至 `docs/screenshots/`），第四张为仓库在线演示站点餐页实拍（静态演示数据）。

<div align="center">
<img src="docs/screenshots/site-cashier.png" alt="收银点餐台" width="100%">
</div>

<p align="center"><sub>收银点餐台</sub></p>

<div align="center">
<img src="docs/screenshots/site-manager.png" alt="门店管理端" width="100%">
</div>

<p align="center"><sub>门店管理端</sub></p>

<div align="center">
<img src="docs/screenshots/site-microapp-menu.png" alt="扫码点餐小程序" width="100%">
</div>

<p align="center"><sub>扫码点餐小程序</sub></p>

<div align="center">
<img src="docs/screenshots/demo-miniapp.png" alt="在线演示 · 扫码点餐菜单页" width="100%">
</div>

<p align="center"><sub>在线演示 · 扫码点餐菜单页</sub></p>

## License

本项目基于 Apache License 2.0 开源协议发布，详见 [LICENSE](LICENSE)。

## 联系

技术问题、bug 反馈、合作与闭源商用授权，都可以直接找我：

- 邮箱：[itxinfei@gmail.com](mailto:itxinfei@gmail.com)
- QQ：747011882 · QQ 群：[661543188](https://qm.qq.com/cgi-bin/qm/qr?k=gNgch-wCkfUu-QbI7DZSudrax2BN7vY0)
- 微信公众号：心飞为你飞
- Gitee：[gitee.com/itxinfei](https://gitee.com/itxinfei) · GitHub：[github.com/itxinfei](https://github.com/itxinfei)

## 商业交付方案

本仓源码以 Apache-2.0 协议开源，可自由修改与商用，不收授权费。若需要在此基础上部署上线、按你的业务改造，或由我方承担交付，请先看方案：

- [在线查看方案](docs/paid/商业交付方案-catering.md)　|　[下载 Word 版](docs/paid/商业交付方案-catering.docx)
- 咨询与报价：itxinfei@gmail.com
