# Xinfei Dining (itxinfei-catering)

[中文](README.md) · English

A multi-tenant restaurant SaaS: an operator console, a merchant console, a touch cashier and scan-to-order, all sharing one set of store, dish and order data. Multi-tenant by design — one deployment serves many restaurant groups, each isolated by tenant headers rather than separate builds.

## Four ends

| End | User | Responsibility | Entry |
| --- | --- | --- | --- |
| Operator console | Platform operator | Create / edit / suspend / recycle enterprise accounts, dictionaries, staff | `itxinfei-catering-ui/next/apps/operator`, BFF `operator-web` (8083) |
| Merchant console | Group admin / store manager | Brand and stores, dishes and combos, tables and zones, staff permissions, sold-out, credit accounts, reports | `itxinfei-catering-ui/next/apps/manager`, BFF `enterprise-web` (8081) |
| Touch cashier | Store cashier | Open table, order, add/return dishes, cash or credit settlement, move table, reverse settlement | `itxinfei-catering-ui/next/apps/cashier`, BFF `cash-web` (8085) |
| Scan to order | Diner | Scan the QR code, browse by category, cart, order, pay | `itxinfei-catering-ui/next/apps/microapp` (Taro 4 → mini program / H5), BFF `microapp-web` (8087) |

## Main flows

1. **Onboarding** — the operator creates an enterprise account (random 8-digit `shopId` and 6-digit password, delivered asynchronously over RabbitMQ), the trial runs 7 days, then converts or renews; the merchant then sets up brand, stores, store managers, dish categories, dishes, combos, table zones, staff and permissions.
2. **Dine-in** — open table (`POST /table/log/open`) → order (`POST /order/add`) → add dish (same endpoint with `orderId`) or return dish (`POST /order/returnDish`) → settle by cash (`POST /order/pay`) or credit (`POST /order/pay/credit`, Seata distributed transaction, credit limit incremented in step) → table cleared. Settled orders can be reversed (`POST /order/reverse`) with an audit trail; credit is repaid from the merchant console (`POST /credit/repayment`).
3. **Scan to order** — QR code → store page → browse by category or search (Elasticsearch) → cart (reuses `/order/add`) → payment (stubbed in development).

## Architecture

Spring Cloud microservices: Nacos for registry and configuration, a single gateway for routing + Sa-Token authentication (`Authorization` header) + tenant-header injection, Redis for shared sessions, MyBatis-Plus with per-tenant data sources, Seata for the credit path, Elasticsearch for dish search, RabbitMQ for asynchronous messages.

Call path: client → `itxinfei-catering-gateway` (8080) → per-end BFF (`itxinfei-catering-web`) → business providers (`itxinfei-catering-service`) → MySQL / Redis / ES / RabbitMQ.

## Tech stack

JDK 25, Spring Boot 4.0.10, Spring Cloud 2025.1.5, Nacos 3.3.0, Sa-Token 1.46, MyBatis-Plus 3.5.18.1, Seata 2.6.0, MySQL 8.4, Redis 8.10.3, RabbitMQ 4.4.1, Elasticsearch, XXL-Job, Vue 3, Taro 4

## License

Apache License 2.0 — see [LICENSE](LICENSE).
## Contact

Questions, bug reports, cooperation and commercial licensing — reach me directly:

- Email: [itxinfei@gmail.com](mailto:itxinfei@gmail.com)
- QQ: 747011882 · QQ group: [661543188](https://qm.qq.com/cgi-bin/qm/qr?k=gNgch-wCkfUu-QbI7DZSudrax2BN7vY0)
- WeChat official account: 心飞为你飞 · scan to follow
  <img src="docs/心飞为你飞.jpg" alt="Xinfei WeChat official account QR code" width="160">
- Gitee: [gitee.com/itxinfei](https://gitee.com/itxinfei) · GitHub: [github.com/itxinfei](https://github.com/itxinfei)