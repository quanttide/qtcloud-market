# CHANGELOG

## [0.1.1] - 2026-12-01

### Changed

- 展示层级改为**业务 > 画像、内容、渠道、活动**（与 profile 档案整体逻辑同构，依次从模糊到精确）：新增 `data/persona.ts`（画像上站），渠道节并入投放/拉新/找人/收口、入口与市场信号，撤掉自造的「案例墙/过程记录/入口/市场信号」分段

## [0.1.0] - 2026-12-01

### Added

- 案例摊晒站首版：五段展示——案例墙（咖啡店游戏、复刻夜市、互动小说、官方参考答案）、过程记录（复刻夜市学习记录）、活动带（演示 → 自媒体发布 → 投放 → 拉新，带进行中/未开始状态）、入口（学员端、小红书）、市场信号（小红书自然帖 500+ 阅读）
- 数据按 profile 档案分工拆三个文件：`data/content.ts` ← content.md、`data/channel.ts` ← channel.md、`data/activity.ts` ← activity.md；画像与内部判断不上站
- 部署链路：`lite/*` tag → `.github/workflows/deploy-lite.yml`（Terraform 建站点桶 / CDN / DNS → npm ci + vite build → 分段上传 OSS → 刷 CDN），域名 `lite.market.cloud.quanttide.com`
- React + Vite + TypeScript 骨架照 qtcloud-course 的 `src/lite`；`npm test` 5 例、`npm run lint`、`npm run build` 通过
