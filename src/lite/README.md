# qtcloud-market-lite

量潮营销云的**业务档案公开站**——展示层级：**业务 > 画像、内容、渠道、活动**，依次从模糊到精确（与 profile 档案整体逻辑同构）。与全量平台分工：lite 只做展示，管理（增删改）归全量平台（立项中）。

数据对齐 profile 档案的分工（单一事实源在 profile 仓）：

| 数据文件 | 对应档案 | 上站内容 |
|---|---|---|
| `src/data/persona.ts` | persona.md（营销画像） | 画像 |
| `src/data/content.ts` | content.md（内容计划与金句） | 内容（案例墙与过程记录） |
| `src/data/channel.ts` | channel.md（渠道） | 渠道（投放/拉新/找人/收口、入口、市场信号） |
| `src/data/activity.ts` | activity.md（活动组织） | 活动顺序与状态 |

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
├── data/
│   ├── persona.ts    # 画像
│   ├── content.ts    # 内容（案例墙与过程记录）
│   ├── channel.ts    # 渠道（投放/拉新/找人/收口、入口、市场信号）
│   └── activity.ts   # 活动顺序与状态
├── App.tsx           # 业务 > 画像 → 内容 → 渠道 → 活动
└── App.test.tsx      # 层级、顺序、数量、状态计数、入口断言
```

## 发布

推送 `lite/*` tag 触发根目录 `.github/workflows/deploy-lite.yml`：Terraform 建桶 / CDN / DNS → 构建上传 OSS → 刷 CDN。域名 `lite.market.cloud.quanttide.com`，证书为 acme.sh 单域名，reloadcmd `~/.acme.sh/deploy-cdn-cert-market-lite.sh`。

## 许可

随仓库 [Apache 2.0](../../LICENSE)。
