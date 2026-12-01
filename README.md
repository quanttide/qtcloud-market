# qtcloud-market

量潮营销云平台——营销内容、活动与渠道的管理平台。

## 目录

- `src/lite` — 案例摊晒站（Vite + React，只读）

## 发布

按 scope 打 tag 触发对应流水线，构建 → OSS 桶 → CDN：

| tag | 工作流 | 桶 / CDN |
|-----|--------|----------|
| `lite/*` | `deploy-lite.yml` | `qtcloud-market-lite` / `lite.market.cloud.quanttide.com` |

## 许可

[Apache 2.0](LICENSE)
