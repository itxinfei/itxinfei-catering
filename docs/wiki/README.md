# 心飞餐饮 · Wiki

面向使用者与二次开发者的操作手册。仓库 README 讲「这是什么」，这里讲「怎么跑起来、怎么发到服务器、怎么改」。

## 入口

| 内容 | 链接 |
|---|---|
| 30 分钟跑起来 | [01-快速开始.md](./01-快速开始.md) |
| 部署与运维 | [02-部署与运维.md](./02-部署与运维.md) |
| 二次开发 | [03-二次开发.md](./03-二次开发.md) |
| 设计系统（仓库根） | [DESIGN.md](https://gitee.com/itxinfei/itxinfei-catering/blob/master/DESIGN.md)（五端统一 token 与组件规范） |
| 高保真原型 | [docs/ui/](https://gitee.com/itxinfei/itxinfei-catering/tree/master/docs/ui)（8 个页面，浏览器直接打开） |
| 授权协议 | [LICENSE](https://gitee.com/itxinfei/itxinfei-catering/blob/master/LICENSE)（Apache-2.0） |
| 源码 | <https://gitee.com/itxinfei/itxinfei-catering> |
| 发行版 | <https://gitee.com/itxinfei/itxinfei-catering/releases>（当前 v3.0.0） |
| 项目官网 | <https://itxinfei.github.io/itxinfei-catering/> · <https://itxinfei-catering.pages.dev/> |

## 适用读者

- 想本地跑通：看 [01-快速开始](./01-快速开始.md)。
- 要上测试/生产机：看 [02-部署与运维](./02-部署与运维.md)。
- 要加业务域或改链路：先看 [03-二次开发](./03-二次开发.md)，再读仓库根 `DESIGN.md`（UI 落地以它为准）。

## 一句话定位

多租户餐饮 SaaS 服务端：运营中心、商家管家、触屏收银、扫码点餐四端共用一套门店、菜品、订单数据，靠 `shop_id`（集团）+ `store_id`（门店）双租户字段隔离。Spring Boot 4.0.10 + JDK 25 微服务架构，网关 + 五个业务域 + 四个 BFF + Vue3/Taro 前端。**支付为开发期打桩，无公共演示环境。**
