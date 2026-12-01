# CHANGELOG

所有显著变更都将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)。

版本遵循语义化版本规范：0.0.x（探索期）→ 0.x.y（验证期）→ x.y.z（正式期）

---

## [Unreleased]
- 许可证改为 Apache 2.0（原 CC BY 4.0）：LICENSE 与 README 许可行同步

### 新增

- `src/site` 对外展示站首版：为什么需要 / 怎么做 / 得到什么 / 先看实物四段关键信息，按核心定位（隐性经验显性化、显性经验系统化）重写不搬 brochure 原文；入口指向业务档案投影站
- 部署链路：`site/*` tag → `.github/workflows/deploy-site.yml`（Terraform 建桶 / CDN / DNS → 构建上传 OSS → 刷 CDN），域名 `market.cloud.quanttide.com`
- `src/lite` 案例摊晒站首版：案例墙 / 过程记录 / 活动带 / 入口 / 市场信号五段，数据按 profile 档案分工拆 `data/{content,channel,activity}.ts`
- 部署链路：`lite/*` tag → `.github/workflows/deploy-lite.yml`（Terraform 建桶 / CDN / DNS → 构建上传 OSS → 刷 CDN），域名 `lite.market.cloud.quanttide.com`
- 仓库初始化：README、CHANGELOG 与许可
