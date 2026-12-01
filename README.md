# qtcloud-market

量潮营销云——**一个业务的营销档案产品**：业务进来，按 **画像、内容、渠道、活动** 四段立起来，依次从模糊到精确（与 profile 档案整体逻辑同构）。

与一般营销 SaaS 的差别：他们卖通用工具——建 campaign、管线索、自动化，流程要客户自己往里填，买到手是空壳；我们卖四段结构本身，特定企业把自己的业务放进来，卖给谁、说什么、从哪触达、做什么动作当场成形——工具是空的，档案是满的。

## 目录

- `src/lite` — 业务档案公开站（Vite + React，只读）：profile 档案的投影，档案怎么分，站就怎么展示

## 发布

按 scope 打 tag 触发对应流水线，构建 → OSS 桶 → CDN：

| tag | 工作流 | 桶 / CDN |
|-----|--------|----------|
| `lite/*` | `deploy-lite.yml` | `qtcloud-market-lite` / `lite.market.cloud.quanttide.com` |

版本号由用户定；流程与坑见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可

[Apache 2.0](LICENSE)
