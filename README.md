# qtcloud-market

量潮营销云——qtcloud 核心定位「**隐性经验显性化、显性经验系统化**」在营销域的实例：把企业营销的隐性经验——老板和老销售脑子里「对谁说、说什么、去哪找、什么时候动」——显性成画像、内容、渠道、活动四段档案，再系统成能接班的活机制：活动从档案长、案例从循环长，人走了系统还在。

四段是显性化的落位格式，不是卖点；卖的是「老销售的脑子变成公司的系统」。

与一般营销 SaaS 的差别：SaaS 记录动作——发了多少、点了多少，存「做了什么」；营销云成型经验，存「为什么对谁这么说」——打法落成档案、连成系统，新人照着能干，越用越准。

## 目录

- `src/site` — 对外展示站（Vite + React）：产品官网，卖营销云
- `src/lite` — 业务档案公开站（Vite + React，只读）：profile 档案的投影，档案怎么分，站就怎么展示

## 发布

按 scope 打 tag 触发对应流水线，构建 → OSS 桶 → CDN：

| tag | 工作流 | 桶 / CDN |
|-----|--------|----------|
| `site/*` | `deploy-site.yml` | `qtcloud-market-site` / `market.cloud.quanttide.com` |
| `lite/*` | `deploy-lite.yml` | `qtcloud-market-lite` / `lite.market.cloud.quanttide.com` |

版本号由用户定；流程与坑见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可

[Apache 2.0](LICENSE)
