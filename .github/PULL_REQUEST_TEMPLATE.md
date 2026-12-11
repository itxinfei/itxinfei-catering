### Associated Issue

Closes #

### What changed

- Modules touched:
- What:
- Why:

### Type of change

- [ ] Feature (feat)
- [ ] Bug fix (fix)
- [ ] Refactor (refactor)
- [ ] Performance (perf)
- [ ] Docs (docs)
- [ ] Build / scripts / config (chore)

### Verification

- [ ] Backend `mvn -B -DskipTests package` passes
- [ ] Frontend `cd itxinfei-catering-ui/next && pnpm install && pnpm build` passes
- [ ] Smoke-tested per `deploy/README.md` (Nacos registration → provider direct call → gateway auth → end-to-end login)
- [ ] API or schema changes reflected in scripts / docs

Notes (steps, screenshots, logs):

### Compatibility & risks

- Database script or config changes:
- Impact on existing request / response contracts:
- Do new queries carry `shop_id` / `store_id` tenant conditions:
- Rollback plan:
