# docs 目录索引

> 心飞餐饮（xfcy）文档与资料总目录。仓库 README 讲「这是什么」，这里给出线上入口与本地资料归档。

## 线上入口

| 内容 | 地址 |
|---|---|
| 源码（Gitee） | <https://gitee.com/itxinfei/xfcy> |
| 发行版 | <https://gitee.com/itxinfei/xfcy/releases>（当前 v3.0.0） |
| 项目官网 | <https://itxinfei.github.io/xfcy/>（GitHub Pages；Cloudflare 上线后并列） |

## 使用手册（Wiki）

Wiki 共四篇，随仓库公开：

| 内容 | 链接 |
|---|---|
| Wiki 首页 | [wiki/README.md](./wiki/README.md) |
| 30 分钟跑起来 | [wiki/01-快速开始.md](./wiki/01-快速开始.md) |
| 部署与运维 | [wiki/02-部署与运维.md](./wiki/02-部署与运维.md) |
| 二次开发 | [wiki/03-二次开发.md](./wiki/03-二次开发.md) |

Gitee Wiki 页面需仓库成员在网页端开启后粘贴上述文件内容（Gitee Wiki 未提供写入 API）。

## 原型与品牌物料（随仓库公开）

| 目录 | 内容 |
|---|---|
| `ui/` | 高保真静态原型 8 页：运营中心、管家端（首页/菜品）、收银端、C 端（菜单/购物车/结果），纯 HTML 浏览器直接打开 |
| `brand/` | 横幅 banner.png / banner.html、现场场景图 scene.png |

## 仅在仓库本地维护（不随仓库公开）

以下文档涉及内部需求与方案，保留在本地工作区，不发布到公开仓库；引用它们时请线下获取：

| 文件 | 内容 |
|---|---|
| `requirements.md` | 需求全量清单（含库表字段依据） |
| `BUSINESS.md` | 状态机、金额口径、租户隔离等业务细则 |
| `MIDDLEWARE_DEPLOYMENT.md` | 内网虚机中间件部署方案与验证清单 |
| `UI_OPTIMIZATION.md` | UI 优化批次记录 |
| `需求分析与技术选型.md` | 早期需求分析与选型过程 |
| `仓库合并方案.md` | 多仓合并过程方案 |

> 如需在公开仓库中补充业务细则，请先把内容脱敏并改写为面向外部读者的版本，再放入 `wiki/`。
