// 把 apps/<app>/dist 部署到 <repo>/docs/demo/<out>
// 用法：node scripts/deploy-demo.mjs operator [manager] [cashier] ...
// 产物前缀来自各端 .env.demo 的 VITE_BASE，脚本不自行拼接路径。
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')          // itxinfei-catering-ui/next
const REPO = path.resolve(ROOT, '..', '..')                    // itxinfei-catering
const DEMO = path.join(REPO, 'docs', 'demo')

const TARGETS = {
  operator: { out: 'admin',   title: '心飞餐饮 · 运营中心演示',   desc: '心飞餐饮运营中心演示：企业准入、字典、运营人员、服务监控，数据为演示虚构。' },
  manager:  { out: 'manager', title: '心飞餐饮 · 门店管家演示',   desc: '心飞餐饮门店管家演示：品牌门店、菜品套餐、桌台、员工权限、沽清与报表，数据为演示虚构。' },
  cashier:  { out: 'cashier', title: '心飞餐饮 · 收银点餐台演示', desc: '心飞餐饮收银点餐台演示：开台点餐、加菜退菜、结账换台，数据为演示虚构。' },
  microapp: { out: 'miniapp', title: '心飞餐饮 · 扫码点餐演示',   desc: '心飞餐饮扫码点餐演示：浏览菜品、购物车、下单支付，数据为演示虚构。', gate: 'login' },
}

const gate = (title) =>
  `<script src="../assets/gate/demo-gate.js" data-demo-project="itxinfei-catering" data-demo-title="心飞餐饮" data-demo-code="itxinfei" data-demo-qrcode="../assets/gate/qrcode.jpg" data-demo-mp-name="心飞为你飞" data-demo-standalone="1"></script>`

// microapp（Taro）无业务登录页：保留独立 login.html（自带 standalone 门禁），业务页用 login 跳转模式
const gateLogin =
  '<script src="../assets/gate/demo-gate.js" data-demo-project="itxinfei-catering" data-demo-title="心飞餐饮" data-demo-code="itxinfei" data-demo-qrcode="../assets/gate/qrcode.jpg" data-demo-mp-name="心飞为你飞" data-demo-login="login.html"></script>'

// 项目规则：演示站第一个画面必须是登录页。hash 路由下直接把首屏钉到登录路由。
const firstScreenLogin =
  '<script>(function(){if(!location.hash||location.hash==="#/"||location.hash==="#"){location.replace("#/login")}})();</script>'

const apps = process.argv.slice(2)
if (!apps.length || apps.some((a) => !TARGETS[a])) {
  console.error('用法: node scripts/deploy-demo.mjs <operator|manager|cashier|microapp> [...]')
  process.exit(1)
}

for (const app of apps) {
  const t = TARGETS[app]
  const dist = path.join(ROOT, 'apps', app, 'dist')
  const out = path.join(DEMO, t.out)

  if (!fs.existsSync(path.join(dist, 'index.html'))) {
    console.error(`[${app}] dist/index.html 不存在，先构建`)
    process.exit(1)
  }

  const isLoginFlow = t.gate === 'login'

  // 整个目录重建，避免旧静态壳文件残留；login 模式保留独立登录页
  if (isLoginFlow) {
    fs.mkdirSync(out, { recursive: true })
    for (const entry of ['index.html', 'js', 'css', 'chunk']) {
      fs.rmSync(path.join(out, entry), { recursive: true, force: true })
    }
    fs.cpSync(dist, out, { recursive: true })
  } else {
    fs.rmSync(out, { recursive: true, force: true })
    fs.mkdirSync(out, { recursive: true })
    fs.cpSync(dist, out, { recursive: true })
  }

  const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
  const inject = [
    `<title>${t.title}</title>`,
    `<meta name="description" content="${t.desc}">`,
    '<meta name="robots" content="noindex,nofollow">',
  ]
  if (!isLoginFlow) inject.push(firstScreenLogin)
  inject.push(isLoginFlow ? gateLogin : gate(t.title))

  const rewritten = html.replace(/<title>[\s\S]*?<\/title>/, inject.join('\n'))

  if (!rewritten.includes('demo-gate.js')) {
    console.error(`[${app}] 门禁未插入，中止`)
    process.exit(1)
  }
  fs.writeFileSync(path.join(out, 'index.html'), rewritten, 'utf8')

  // 自检：入口页必须指向子路径
  const base = `/itxinfei-catering/demo/${t.out}/`
  const hasBase = /src="\/itxinfei-catering\/demo\//.test(rewritten)
  const count = (dir) => fs.readdirSync(dir, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? count(path.join(dir, e.name)) : 1), 0)
  console.log(`[${app}] → docs/demo/${t.out}  ${count(out)} 个文件  前缀${hasBase ? 'OK' : '缺失!'}`)
  if (!hasBase) process.exit(1)
}