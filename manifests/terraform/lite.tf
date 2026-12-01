# ============================================================
# 案例摊晒站 lite（lite.market.cloud.quanttide.com）
#
# 部署链路（.github/workflows/deploy-lite.yml）：
#   lite/* tag → Actions（npm ci + vite build + ossutil cp）→ 本桶（静态网站托管）
#   → 阿里云 CDN（lite.market.cloud.quanttide.com）→ 用户浏览器
#
# 说明：
#   - 桶私有，CDN 私有回源鉴权与根路径改写照 qtcloud-course 的 lite.tf 同一套；
#     账号级 RAM 角色 AliyunCDNAccessingPrivateOSSRole 已存在，本仓不重复建。
#   - 证书：lite.market.cloud.quanttide.com 是三层子域，*.quanttide.com 泛域名
#     不覆盖，须 acme.sh 单域名证书；reloadcmd 为
#     ~/.acme.sh/deploy-cdn-cert-market-lite.sh（与 course-lite 同款）。
#   - 强制 HTTPS（lite_https_force）资源就位但暂不进 workflow 的 target：
#     证书绑定 CDN 后再打开——照 qtcloud-course 的 alpha.3 做法。
#   - 前置：quanttide.com 已完成 ICP 备案。
# ============================================================

resource "alicloud_oss_bucket" "lite" {
  bucket = var.oss_lite_bucket

  tags = {
    App         = "qtcloud-market-lite"
    Environment = var.environment
  }

  # 静态网站托管：index.html 为入口（Vite SPA，深链接回退首页）
  website {
    index_document = "index.html"
    error_document = "index.html"
  }
}

resource "alicloud_cdn_domain_new" "lite" {
  domain_name = "lite.market.cloud.quanttide.com"
  cdn_type    = "web"

  sources {
    content  = "${var.oss_lite_bucket}.${var.oss_endpoint}"
    type     = "oss"
    port     = 80
    priority = 20
  }
}

# 私有 Bucket 回源开关（l2_oss_key：private_oss_auth=on）
resource "alicloud_cdn_domain_config" "lite_private_back" {
  domain_name   = alicloud_cdn_domain_new.lite.domain_name
  function_name = "l2_oss_key"
  function_args {
    arg_name  = "private_oss_auth"
    arg_value = "on"
  }
}

# 根路径改写：私有回源与 OSS 网站托管默认首页重写的已知冲突（/ 回源 403）
resource "alicloud_cdn_domain_config" "lite_root_rewrite" {
  domain_name   = alicloud_cdn_domain_new.lite.domain_name
  function_name = "back_to_origin_url_rewrite"
  function_args {
    arg_name  = "source_url"
    arg_value = "^/$"
  }
  function_args {
    arg_name  = "target_url"
    arg_value = "/index.html"
  }
  function_args {
    arg_name  = "flag"
    arg_value = "break"
  }
}

# 强制 HTTPS：证书绑定到 CDN 后打开，HTTP 301 到 HTTPS
# （首次部署不进 workflow target，证书就位后再 apply 本资源）
resource "alicloud_cdn_domain_config" "lite_https_force" {
  domain_name   = alicloud_cdn_domain_new.lite.domain_name
  function_name = "https_force"
  function_args {
    arg_name  = "enable"
    arg_value = "on"
  }
}

# ── DNS：CNAME 接入 ─────────────────────────────────────────

resource "alicloud_alidns_record" "lite" {
  domain_name = "quanttide.com"
  rr          = "lite.market.cloud"
  type        = "CNAME"
  value       = alicloud_cdn_domain_new.lite.cname
  ttl         = 600
}
