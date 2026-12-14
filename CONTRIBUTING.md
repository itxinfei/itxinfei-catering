# 参与贡献

感谢愿意参与心飞餐饮（itxinfei-catering）。

## 一、开发环境

| 组件 | 版本 |
|---|---|
| JDK | 25 |
| Maven | 3.9+ |
| Node.js / pnpm | ≥ 18 / ≥ 9（仅前端需要） |
| Docker Desktop | 用于起中间件 |

中间件清单与内网部署口径见仓库根 [deploy/README.md](deploy/README.md)。

## 二、分支约定

- `master`：保持可构建、可启动的稳定状态
- `feat/<主题>`：新功能
- `fix/<主题>`：缺陷修复
- `docs/<主题>`：文档

分支合并到 `master` 走 Pull Request，不要直接向 `master` 强推。

## 三、提交规范

提交信息用中文，格式沿用 Conventional Commits：

```
<type>: <简述>

可选正文：为什么改、影响范围、验证方式
```

`type` 常用值：

- `feat`：新增功能
- `fix`：修复缺陷
- `docs`：文档
- `refactor`：重构，不改变行为
- `perf`：性能优化
- `chore`：构建、脚本、配置
- `test`：测试

一次提交只做一件事，不要把格式化、重命名和功能改动混在一起。数据库脚本单独提交。

## 四、提交前自检

后端：

```powershell
mvn -B -DskipTests package
```

前端：

```bash
cd itxinfei-catering-ui/next
pnpm install
pnpm build
```

涉及业务链路的改动，按 [deploy/README.md](deploy/README.md) 的冒烟顺序自测一遍：Nacos 注册 → provider 直连 → 网关鉴权 → 端到端登录。

提交 PR 时请写明：改了哪些模块、怎么验证的、有没有数据库或配置变更。

## 五、Issue 规范

- 报 Bug：贴版本（tag）、运行环境、复现步骤、关键日志，报错截图直接贴图
- 提需求：说明业务场景和期望结果，不要只写"优化一下"
- 安全问题：不要公开提 Issue，按 [SECURITY.md](SECURITY.md) 私下联系维护者

## 六、发版

标签格式 `v<主版本>.<次版本>.<修订号>`；当前正式版为 v3.0.0，发行记录见 [CHANGELOG.md](CHANGELOG.md) 与 [Gitee Releases](https://gitee.com/itxinfei/itxinfei-catering/releases)。

## 七、行为约定

- 不提交构建产物、依赖目录、个人 IDE 配置
- 不把数据库密码、第三方 Key 等敏感信息写进仓库
- 讨论对事不对人，拒绝空泛否定，给出可复现的依据
