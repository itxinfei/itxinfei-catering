# 变更日志

本文件记录每个发行版本的主要变化，格式参照 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)。

## [未发布]

暂无待发布变更。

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
