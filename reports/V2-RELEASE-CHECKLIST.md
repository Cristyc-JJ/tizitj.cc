# tizitj.cc｜V2.0 上线前发布与站长平台操作清单

> 未经用户明确授权，本项目未向正式域名部署、未推送代码至远程仓库、未向外部站长平台提交 URL。

## 1. 本地预检状态（已完成）

- [x] `npm.cmd run build` 通过（Exit 0，72 个可索引 HTML + Pagefind 索引）
- [x] `node scripts/check-site.mjs` 通过（0 问题、0 断链、0 重复 Title、0 JSON-LD 错误）
- [x] `bing-blog-seo/scripts/check.mjs` 通过（72/72 静态可达、0 findings）
- [x] `bing-blog-seo/scripts/overlap.mjs` 通过（0 重复标题、0 重复段落）
- [x] 10 视口真实浏览器测试完成（首页 320–430px 溢出已修复）
- [x] 边缘节点价格口径核验完毕（`¥15/月 限时体验月付` 与 `~¥5.9/月 45G 年付用券折算`，严格月付 → 年付 → 一次性）
- [x] 商业链接统一标注 `rel="sponsored noopener noreferrer"`

## 2. 上线前待用户确认与补齐项

- [ ] **添加 `favicon.ico`**（可选）：当前仅提供 `/favicon.svg`，开发环境检测到浏览器自动请求 `/favicon.ico` 报 404，上线前可补充 `docs/public/favicon.ico` 消除控制台噪音。
- [ ] **配置真实 `INDEXNOW_KEY`**：在构建环境变量中注入真实 Key 后执行 `npm.cmd run build` 与 `npm.cmd run indexnow`，脚本将自动在根目录生成 `<KEY>.txt` 并校验 HTTPS 访问。
- [ ] **部署方式选择**：将 `docs/.vitepress/dist` 部署至 Apache（已含 `.htaccess`）或 Cloudflare Pages（已含 `_headers`、`_redirects`）。
- [ ] **Bing Webmaster Tools**：验证域名 `https://tizitj.cc/` 所有权并提交 `https://tizitj.cc/sitemap.xml`（提交成功不等于收录成功）。
- [ ] **Google Search Console**：验证域名并提交 `https://tizitj.cc/sitemap.xml`，持续观察覆盖率与核心网页指标（CWV）。
- [ ] **内容持续扩写**：针对 `V2-CONTENT-EXPANSION.md` 列出的 27 个短篇页面，在获得真实测试记录或进一步官方资料后迭代补充。
