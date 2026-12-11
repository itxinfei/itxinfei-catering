### 关联 Issue

Closes #

### 改动说明

- 涉及模块：
- 改了什么：
- 为什么这样改：

### 变更类型

- [ ] 新功能（feat）
- [ ] 缺陷修复（fix）
- [ ] 重构（refactor）
- [ ] 性能优化（perf）
- [ ] 文档（docs）
- [ ] 构建 / 脚本 / 配置（chore）

### 验证方式

- [ ] 后端 `mvn -B -DskipTests package` 通过
- [ ] 前端 `cd itxinfei-catering-ui/next && pnpm install && pnpm build` 通过
- [ ] 按 `deploy/README.md` 冒烟顺序自测（Nacos 注册 → provider 直连 → 网关鉴权 → 端到端登录）
- [ ] 涉及接口或表结构变更已同步脚本 / 文档

补充说明（测试步骤、截图、日志）：

### 兼容性与风险

- 是否涉及数据库脚本或配置变更：
- 是否影响已有接口的入参 / 出参：
- 新增查询是否带 `shop_id` / `store_id` 租户条件：
- 回滚方式：
