# tizitj.cc｜V2.0 Technical SEO 与结构化数据报告

- **检测脚本**：`node scripts/check-site.mjs`、`node bing-blog-seo/scripts/check.mjs "docs/.vitepress/dist" "https://tizitj.cc"`
- **构建产物**：`docs/.vitepress/dist`（VitePress `v1.6.4` SSG）

## 1. 静态 HTML 与元数据检查

| 检查项 | 实测结果 | 状态 |
| --- | --- | --- |
| 可索引页面 / Sitemap 条目 | `72 / 72` | 通过 |
| 重复 Title | `0` | 通过 |
| 缺失 Title / Description | `0 / 0` | 通过 |
| 多 H1 或缺失 H1 页面 | `0` | 通过（已修复 `/annual/2026/` 与 `/annual/2027/` 缺失 H1） |
| 缺失 Canonical | `0` | 通过 |
| 断链（站内） | `0` | 通过 |
| JSON-LD 语法/结构错误 | `0` | 通过 |
| `robots.txt` / `rss.xml` | 已生成（RSS 含 50 条） | 通过 |
| Apache `.htaccess` / Cloudflare `_headers` | 已生成 | 通过 |
| Pagefind 索引 | 72 页 / 37,132 词（`zh-cn`） | 通过 |
| IndexNow Key | 未配置环境变量，未生成假 Key | 待用户提供真实 Key |

## 2. 本轮修复明细

1. 修复 `PortalEditorialLayout.vue` 中 `AnnualReportLayout` 分支缺失 `<h1>` 的问题，确保 72/72 页面均有且仅有一个语义 `<h1>`。
2. 修复 `BreadcrumbBar.vue` 中指向不存在路径的 17 处父级链接。
3. 严禁虚构 `Review`、`AggregateRating` 或虚假作者资质；仅根据页面实际类型输出对应 JSON-LD（`Organization`、`WebSite`、`WebPage`、`Article`、`BreadcrumbList`、`ItemList`、`FAQPage`、`HowTo`）。
4. 商业外链统一标注 `rel="sponsored noopener noreferrer"`。
