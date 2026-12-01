# qtcloud-market-lite

量潮营销云的**案例摊晒站**——公开的只读站，把「不解释、把东西摆出来」这个策略站化。
与全量平台分工：lite 只做展示，管理（内容/活动/渠道的增删改）归全量平台（立项中）。

数据对齐 profile 档案的分工（单一事实源在 profile 仓，这里只放对外的面）：

| 数据文件 | 对应档案 | 上站内容 |
|---|---|---|
| `src/data/content.ts` | content.md（内容计划与金句） | 案例墙与过程记录 |
| `src/data/channel.ts` | channel.md（渠道） | 入口与市场信号 |
| `src/data/activity.ts` | activity.md（活动组织） | 活动顺序与状态 |

画像与内部判断（persona、report）不上站。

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
│   ├── content.ts    # 案例墙与过程记录
│   ├── channel.ts    # 入口与市场信号
│   └── activity.ts   # 活动顺序与状态
├── App.tsx           # 五段展示：案例墙 → 过程记录 → 活动 → 入口 → 市场信号
└── App.test.tsx      # 顺序、数量、状态计数、入口断言
```

## 发布

推送 `lite/*` tag 触发根目录 `.github/workflows/deploy-lite.yml`：Terraform 建桶 / CDN / DNS → 构建上传 OSS → 刷 CDN。域名 `lite.market.cloud.quanttide.com`，证书为 acme.sh 单域名，reloadcmd `~/.acme.sh/deploy-cdn-cert-market-lite.sh`。

## 许可

随仓库 [Apache 2.0](../../LICENSE)。
