# CHANGELOG

## [0.1.0] - 2026-12-01

### Added

- 对外展示站首版：四段关键信息——为什么需要（经验锁在人脑 / 证据锁在墙内 / 工具接不住）、怎么做（显性化 → 系统化）、得到什么（活档案 / 离了谁都能转 / 对外一面墙）、先看实物（入口指向业务档案投影站）；按核心定位有意重写，不整段搬 brochure 原文
- 部署链路：`site/*` tag → `.github/workflows/deploy-site.yml`（Terraform 建站点桶 / CDN / DNS → 构建上传 OSS → 刷 CDN），域名 `market.cloud.quanttide.com`
- React + Vite + TypeScript 骨架照 qtcloud-course 的 `src/lite`；`npm test` 4 例、`npm run lint`、`npm run build` 通过
