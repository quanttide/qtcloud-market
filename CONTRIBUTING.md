# CONTRIBUTING

qtcloud-market 的贡献流程。骨架与惯例的事实源是现成样本（`qtcloud-course` 的 `src/lite`），不凭记忆自创。

## 骨架照样本抄

- 新增目录与文件照 `qtcloud-course` 的 `src/lite` 抄：样本里没有的文件不加，样本里有的逐个抄全
- 现有骨架：`src/lite/`（业务档案投影）、`src/site/`（对外展示站）、`.github/workflows/deploy-{lite,site}.yml`、`manifests/terraform/`（providers / variables / versions / lite.tf / site.tf）

## 数据改动：先档案，后同步

单一事实源在 profile 仓（`data/profile/quanttide-tech/qtclass/`），站上数据是投影：

1. 先改 profile 档案正本（persona / content / channel / activity 对应篇）
2. 再同步 `src/lite/src/data/{persona,content,channel,activity}.ts`，分段与档案一一对应，不增删段
3. 三绿：`npm test`、`npm run lint`、`npm run build`（在 `src/lite/` 下）
4. 记 CHANGELOG，提交推送

## 发布

1. 版本号由用户定；改 `src/lite/package.json` 的 version，CHANGELOG 把 `[Unreleased]` 落成版本节
2. **先推 main，再推 tag**——实测：tag 先于默认分支到位时 workflow 不触发，只能删 tag 重推
3. 推 `lite/vX.Y.Z` → `deploy-lite.yml`、推 `site/vX.Y.Z` → `deploy-site.yml`：Terraform（桶 / CDN / DNS，只 -target 本清单资源）→ 构建 → 分段上传 OSS → 刷 CDN
4. 证书：acme.sh 单域名（DNS-01，无泛域名覆盖的子域都要单独签），reloadcmd 按站取 `~/.acme.sh/deploy-cdn-cert-{market-site,market-lite}.sh`，续期自动重绑；`*_https_force` 资源就位但**证书绑定后才 apply**（首次部署不进 workflow target）
5. 发布后逐层 bump 指针：本仓 → `domains/quanttide-market/apps/qtcloud-market` → `categories/quanttide-platform/apps/qtcloud-market`（产品清单行同步为新 tag）→ 根仓；提交推送

## 提交

- 提交即推送；提交前核对全量暂存清单，只提交本次相关路径
