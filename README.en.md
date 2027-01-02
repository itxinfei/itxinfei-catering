> 说明：本文含内网环境地址，仅作演示 / 联调参考。

<p align="center"><img src="docs/brand/banner.png" alt="ITXINFEI DINING" width="100%"/></p>

<h1 align="center">ITXINFEI Dining</h1>

<p align="center">
  <b>Multi-tenant restaurant SaaS: operator console, merchant console, touch cashier and scan-to-order share one set of store, dish and order data</b><br/>
  12 runnable Spring applications (gateway + 7 business services + 4 end BFFs), isolated by <code>shop_id</code> / <code>store_id</code> tenant fields, covering ordering, cashier, credit and business reports
</p>

<p align="center">
  <b>GitHub Pages</b>　
  <a href="https://itxinfei.github.io/itxinfei-catering/"><b>🌐 Website</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-catering/demo/admin/"><b>🖥 Admin Console</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-catering/demo/manager/"><b>🏠 Store Manager</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-catering/demo/cashier/"><b>💰 Cashier</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-catering/demo/miniapp/"><b>🍜 Scan-to-Order</b></a>
</p>

<p align="center">
  <b>Cloudflare</b>　
  <a href="https://itxinfei-catering.pages.dev/"><b>🌐 Website</b></a> ·
  <a href="https://itxinfei-catering.pages.dev/demo/admin/"><b>🖥 Admin Console</b></a> ·
  <a href="https://itxinfei-catering.pages.dev/demo/manager/"><b>🏠 Store Manager</b></a> ·
  <a href="https://itxinfei-catering.pages.dev/demo/cashier/"><b>💰 Cashier</b></a> ·
  <a href="https://itxinfei-catering.pages.dev/demo/miniapp/"><b>🍜 Scan-to-Order</b></a>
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

<p align="center">English · <a href="README.md">简体中文</a></p>

<p align="center"><sub>The demo sites use static mock data and are not connected to a real backend. Entry access code: <code>itxinfei</code> (same on Cloudflare and GitHub Pages); demo account <code>admin / 123456</code> is prefilled and everything runs in the browser. GitHub Pages is the backup mirror.</sub></p>

<p align="center">
  <a href="#what-is-it">What is it</a> ·
  <a href="#four-ends">Four ends</a> ·
  <a href="#main-flows">Main flows</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#ui-and-prototypes">UI &amp; prototypes</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#links">Links</a> ·
  <a href="https://itxinfei.github.io/itxinfei-catering/">Project website</a>
</p>

---

## What is it

ITXINFEI Dining (心飞餐饮) is a multi-tenant SaaS for the restaurant industry. A group or a single store completes the closed loop **ordering → cashier → credit → business reports** in one system, with `shop_id` (group) / `store_id` (store) dual-tenant fields isolating data.

The early stack (Spring Boot 2.1.6 + Spring Cloud Greenwich.SR2, circa 2019) has been fully upgraded to Spring Boot 4.0.10 + JDK 25 + Spring Cloud 2025.1.5 microservices. Modules follow the `itxinfei-catering-*` naming (the Java package remains `com.itxinfei.catering`); the frontend is rewritten as a pnpm monorepo under `itxinfei-catering-ui/next/` following [DESIGN.md](DESIGN.md). The project is under active development: the five backend business domains plus the four BFFs run the core flows, and frontend pages are being added iteratively.

### Pain points and solutions

| Concern | How this project solves it |
|---|---|
| Group and store data are mixed; HQ cannot see a single store's books | `shop_id` / `store_id` dual-tenant isolation; group and stores each see their own data |
| Ordering, cashier, credit and reports are separate systems that never reconcile | One system runs ordering → cashier → credit → reports end to end |
| Cashier, manager and customer permissions are mixed | Operator governs access, manager governs the store, cashier governs the counter, customer governs their own order — clear boundaries |
| A shared multi-tenant database risks data leakage | Sa-Token authentication + tenant-header injection, enforced at the gateway |

## Four ends

| End | User | Responsibility | Code location |
|---|---|---|---|
| Operator console | Platform operator | Create / edit / suspend / recycle enterprise accounts, dictionaries, operator staff | Frontend `itxinfei-catering-ui/next/apps/operator` · BFF `operator-web` (8083) |
| Merchant console | Group admin / store manager | Brand and stores, dishes and combos, tables and zones, staff permissions, sold-out, credit accounts, business reports | Frontend `itxinfei-catering-ui/next/apps/manager` · BFF `enterprise-web` (8081) |
| Touch cashier | Store cashier | Open table, order, add/return dishes, cash or credit settlement, move table, reverse settlement | Frontend `itxinfei-catering-ui/next/apps/cashier` · BFF `cash-web` (8085) |
| Scan to order | Diner | Scan the WeChat QR code, browse categories and dishes, cart and place an order, pay | Frontend `itxinfei-catering-ui/next/apps/microapp` (Taro 4 → mini program / H5) · BFF `microapp-web` (8087, `/microApp`) |

Cut-end logic: the operator governs access, group/store admins govern their own stores, cashiers govern the counter, and customers govern their own order — permission boundaries stay clear and never cross. The three B-end ends and the C-end share the same store, dish, order and table data.

## Main flows

### 1. Onboarding

The operator creates an enterprise account in the operator console (random 8-digit `shopId` + 6-digit password, delivered asynchronously via RabbitMQ SMS) → a 7-day trial, then conversion or renewal → the merchant logs into the console to set up brand, stores, store managers, dish categories / dishes / combos, table zones, staff and permissions.

### 2. Dine-in main flow (cashier)

Open table (`POST /table/log/open`) → order (`POST /order/add`) → add dish (same endpoint with `orderId`) / return dish (`POST /order/returnDish`) → settle by cash (`POST /order/pay`) or credit (`POST /order/pay/credit`, Seata distributed transaction, credit limit incremented in step) → table cleared automatically. Settled orders can be reversed (`POST /order/reverse`) back to unpaid with an audit trail; credit is repaid later from the merchant console (`POST /credit/repayment`).

### 3. Customer scan-to-order

Scan the QR code on the table to enter the store page → browse dishes and combos by category / search (Elasticsearch) → cart and place an order (reuses `/order/add`) → pay (stubbed in development).

> For state machines, cent-based amounts and tenant isolation, see [docs/BUSINESS.md](docs/BUSINESS.md); the full requirement list is in [docs/requirements.md](docs/requirements.md).

## Architecture

Spring Cloud microservices: Nacos for registry and configuration, a single gateway for routing + Sa-Token authentication (`Authorization` header) + tenant-header injection, Redis for shared sessions, MyBatis-Plus, Seata distributed transactions (the credit path), Elasticsearch for dish search, and RabbitMQ for asynchronous messages (e.g. onboarding SMS).

Call path: client → `itxinfei-catering-gateway` (8080) → per-end BFF (`itxinfei-catering-web`) → business providers (`itxinfei-catering-service`) → MySQL / Redis / ES / RabbitMQ.

| Module | Responsibility |
|---|---|
| `itxinfei-catering-common` | Common utilities and base components |
| `itxinfei-catering-gateway` | API gateway: routing, CORS, Sa-Token checks, tenant-context injection |
| `itxinfei-catering-service` (parent) | Microservice business layer |
| `itxinfei-catering-service-common` | Shared service-layer dependencies |
| `itxinfei-catering-operator` / `itxinfei-catering-operator-api` | Operator domain: enterprise accounts, dictionaries, staff |
| `itxinfei-catering-shop` / `itxinfei-catering-shop-api` | Group domain: brands, stores |
| `itxinfei-catering-store` / `itxinfei-catering-store-api` | Store domain: dishes, combos, tables, staff, sold-out, credit, reports |
| `itxinfei-catering-order` / `itxinfei-catering-order-api` | Order domain: open table, ordering, settlement, reverse |
| `itxinfei-catering-es` / `itxinfei-catering-es-api` | Dish search (Elasticsearch) |
| `itxinfei-catering-service-job` | Scheduled jobs (XXL-Job) |
| `itxinfei-catering-service-mq` | Message consumption (RabbitMQ) |
| `itxinfei-catering-web` (parent) | BFF presentation layer |
| `itxinfei-catering-enterprise-web` | Merchant-console BFF (8081) |
| `itxinfei-catering-operator-web` | Operator-console BFF (8083) |
| `itxinfei-catering-cash-web` | Cashier BFF (8085) |
| `itxinfei-catering-microapp-web` | C-end BFF (8087, context-path `/microApp`, independent StpLogic) |
| `itxinfei-catering-web-common` | Shared presentation-layer dependencies |

**Core tech stack** (main versions are governed by the root `pom.xml`, `itxinfei-catering-ui/next/package.json` and `deploy/docker-compose.yml`):

| Layer | Stack |
| --- | --- |
| Foundation | JDK 25, Spring Boot 4.0.10, Spring Cloud 2025.1.5, Spring Cloud Alibaba 2025.1.0.0 |
| Registry / config / gateway | Nacos 3.3.1, Spring Cloud Gateway |
| Persistence / search | MyBatis-Plus 3.5.18.1, MySQL 8.4.13, Redis 8.10.3, Elasticsearch 9.5.7 |
| Messaging / transactions / jobs | RabbitMQ 4.4.1, Seata 2.6.0, XXL-Job 3.5 |
| Security / tools | Sa-Token 1.46.0, springdoc-openapi 3.2.1, FastJSON2 2.0.66, EasyExcel 4.0.3 |
| Frontend | Vue 3, TypeScript 5, Vite 6, Taro 4 (WeChat mini program), pnpm 10 / Node 24.16.0 |

## Key numbers

The figures below come from the module table and the locked versions / ports above; they describe project structure and versions, not performance benchmarks.

- **4 ends**: operator console, merchant console, touch cashier and scan-to-order, sharing store / dish / order / table data
- **5 business domains**: operator, group, store, order and search, each with an independent service + api module
- **4 BFF ports**: 8081 (merchant), 8083 (operator), 8085 (cashier), 8087 (C-end); gateway 8080 as the single entry
- **Spring Boot 4.0.10 / JDK 25 / Spring Cloud 2025.1.5**, upgraded from Boot 2.1.6 (2019)

## UI and prototypes

- **High-fidelity static prototypes**: [docs/ui/](docs/ui/) has 8 pages (manager / operator / cashier / microapp), plain HTML openable directly in a browser.
- **Design system**: [DESIGN.md](DESIGN.md) (visual direction: category-standard) + `itxinfei-catering-ui/next/packages/ui` (`@itxinfei/ui` components, tokens and state semantics).
- **New frontend project**: `itxinfei-catering-ui/next/` (pnpm monorepo: `apps/` five apps + `packages/` ui, api, auth).
- The legacy `itxinfei-catering-ui/itxinfei-catering-guanjia`, `itxinfei-catering-yunyin`, `itxinfei-catering-weixin` and `itxinfei-catering-diancan` are kept as visual / interaction reference only and are not the current state.

## Getting started

### 1. Middleware (Docker Compose)

```powershell
docker compose -f deploy/docker-compose.yml up -d     # Nacos 3.3.1 / MySQL 8.4.13 / Redis 8.10.3 / RabbitMQ 4.4.1 / Elasticsearch 9.5.7
pwsh deploy/nacos/import.ps1                          # import the Nacos config set
```

Optional middleware (XXL-Job Admin, Seata):

```powershell
docker compose -f deploy/docker-compose.yml -f deploy/docker-compose.optional.yml --profile xxljob up -d
docker compose -f deploy/docker-compose.yml -f deploy/docker-compose.optional.yml --profile seata  up -d
```

Database: first run [deploy/sql/init.sql](deploy/sql/init.sql) to create the 4 business databases, then import the `V1__itxinfei_catering_*.sql` files under [deploy/sql/](deploy/sql/) in order (29 tables + views; manual import, no automatic migration).

### 2. Backend

`application.yml` defaults to the intranet Nacos (192.168.20.88:8848); override the addresses locally before starting:

```powershell
$env:SPRING_CLOUD_NACOS_DISCOVERY_SERVERADDR = "127.0.0.1:8848"
$env:SPRING_CLOUD_NACOS_CONFIG_SERVERADDR    = "127.0.0.1:8848"
# then start gateway / each web BFF / each provider (IDE or mvn spring-boot:run)
```

Requirements: JDK 25 + Maven. Smoke order and verification points: [deploy/README.md](deploy/README.md).

### 3. Frontend

```bash
cd itxinfei-catering-ui/next
pnpm install
pnpm dev        # all apps; or pnpm --filter @itxinfei/manager dev to start one end
```

Requirements: Node 24.16.0 (`.nvmrc`) + pnpm 10 (`packageManager`).

## Links

- Code repository: <https://gitee.com/itxinfei/itxinfei-catering> (frontend and backend in one repo; the frontend lives under `itxinfei-catering-ui/`)

![WeChat official account QR code](docs/心飞为你飞.jpg)

QQ group 661543188 ｜ Email itxinfei@gmail.com

---

Repo: [gitee.com/itxinfei/itxinfei-catering](https://gitee.com/itxinfei/itxinfei-catering)　·　[github.com/itxinfei/itxinfei-catering](https://github.com/itxinfei/itxinfei-catering)<br>
Website: [itxinfei.github.io/itxinfei-catering](https://itxinfei.github.io/itxinfei-catering/)　·　[itxinfei-catering.pages.dev](https://itxinfei-catering.pages.dev/)

## Screenshots

> The first three are archived from the original repository screenshots (`docs/site/shots/`, moved to `docs/screenshots/`); the fourth is a live demo menu page (static demo data).

<div align="center">
<img src="docs/screenshots/site-cashier.png" alt="Cashier" width="100%">
</div>

<p align="center"><sub>Cashier</sub></p>

<div align="center">
<img src="docs/screenshots/site-manager.png" alt="Store manager" width="100%">
</div>

<p align="center"><sub>Store manager</sub></p>

<div align="center">
<img src="docs/screenshots/site-microapp-menu.png" alt="Scan-to-order mini program" width="100%">
</div>

<p align="center"><sub>Scan-to-order mini program</sub></p>

<div align="center">
<img src="docs/screenshots/demo-miniapp.png" alt="Live demo · scan-to-order menu" width="100%">
</div>

<p align="center"><sub>Live demo · scan-to-order menu</sub></p>

## License

This project is released under the Apache License 2.0 — see [LICENSE](LICENSE).

## Contact

Questions, bug reports, cooperation and commercial licensing — reach me directly:

- Email: [itxinfei@gmail.com](mailto:itxinfei@gmail.com)
- QQ: 747011882 · QQ group: [661543188](https://qm.qq.com/cgi-bin/qm/qr?k=gNgch-wCkfUu-QbI7DZSudrax2BN7vY0)
- WeChat official account: 心飞为你飞
- Gitee: [gitee.com/itxinfei](https://gitee.com/itxinfei) · GitHub: [github.com/itxinfei](https://github.com/itxinfei)
