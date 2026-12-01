# qtcloud-market-site

量潮营销云的**对外展示站**（Vite + React）：产品官网，回答「为什么需要营销云」。

- 按 qtcloud 核心定位（隐性经验显性化、显性经验系统化）组织**关键信息**——为什么需要 / 怎么做 / 得到什么 / 先看实物，有意重写要点，不整段搬宣传册原文；
- 与 lite 的分工：**site 卖产品，lite 是业务档案的只读投影**。

## 开发

```bash
npm install
npm test        # vitest
npm run lint    # eslint
npm run build   # tsc -b && vite build
```

## 结构

```
src/
├── content.ts     # 关键信息（三个事实、两步、三个得到、实物入口）
├── App.tsx        # 四段展示
└── App.test.tsx   # 层级、数量、首屏点题、入口断言
```

## 发布

推送 `site/*` tag 触发根目录 `.github/workflows/deploy-site.yml`：Terraform 建桶 / CDN / DNS → 构建上传 OSS → 刷 CDN。域名 `market.cloud.quanttide.com`，证书为 acme.sh 单域名，reloadcmd `~/.acme.sh/deploy-cdn-cert-market-site.sh`。

## 许可

随仓库 [Apache 2.0](../../LICENSE)。
