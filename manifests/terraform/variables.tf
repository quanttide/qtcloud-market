variable "region" {
  description = "阿里云地域"
  type        = string
  default     = "cn-hangzhou"
}

variable "project" {
  description = "项目名（资源命名前缀）"
  type        = string
  default     = "qtcloud-market"
}

variable "environment" {
  description = "环境：dev / prod"
  type        = string
  default     = "prod"
}

variable "oss_endpoint" {
  description = "阿里云 OSS Endpoint"
  type        = string
  default     = "oss-cn-hangzhou.aliyuncs.com"
}

variable "oss_lite_bucket" {
  description = "案例摊晒站 lite 站点桶名（OSS 全局唯一；可覆盖，默认 qtcloud-market-lite）"
  type        = string
  default     = "qtcloud-market-lite"
}

variable "oss_site_bucket" {
  description = "对外展示站 site 站点桶名（OSS 全局唯一；可覆盖，默认 qtcloud-market-site）"
  type        = string
  default     = "qtcloud-market-site"
}
