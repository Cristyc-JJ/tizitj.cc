# tizitj.cc｜V2.0 内部链接与可达性审计报告

- **检测脚本**：`node scripts/audit-content.mjs` + `node bing-blog-seo/scripts/check.mjs` + `node scripts/check-site.mjs`
- **基准时间**：2026-12-20

## 1. 审计结果

| 指标 | 实测值 | 说明 |
| --- | --- | --- |
| Markdown 站内链接总数 | **562** | 不含导航栏、页脚与相关阅读动态组件注入链接 |
| 静态 HTML 可达页面 | **72 / 72** | 从 `/` 出发可静态爬行至全站所有可索引页面 |
| 孤立页面数 | **0** | `orphans: []` |
| 断链 / 无效内部路径 | **0** | `brokenLinks: []` |
| 面包屑异常链接 | **0** | 已将 17 处曾指向 `/compare/`、`/guide/` 的面包屑修正为 `/compare/plans/`、`/guide/complete-selection-guide/` |

## 2. 本轮关键修复记录

1. **补齐 11 个缺失内部路由**：通过全站链接扫描将导航与正文引用但未落盘的 11 个页面全部补齐。
2. **修复 2 个静态不可达页面**：在 `PortalHome.vue` 的 `knowledgeSilos` 模块补充 `/compare/coupon-calculation-guide/` 与 `/guide/beginner-first-buy/` 的真实 `<a href>` 入口，实现 **72/72** 静态可达。
3. **统一 7 个推荐下拉入口**：`/ranking/`、`/guide/easy-to-use/`、`/guide/stability/`、`/guide/speed/`、`/guide/budget/`、`/compare/value/`、`/airport/` 均搭载完整 `EdgeNovaSpotlight` 与 12 品牌交互 `RankingBoard`，并互相指向品牌档案与套餐对比页。
