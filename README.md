# tizitj.cc｜权威梯子推荐

- **正式域名**：`https://tizitj.cc/`
- **中文品牌**：权威梯子推荐（英文品牌字段留空）
- **品牌口号**：专业评测，理性选择，找到适合你的梯子。
- **视觉系统**：`Prism Intelligence · 光学棱镜`（极光白、液态银、透明光学玻璃与光谱蓝）
- **技术架构**：VitePress + Vue 3 + TypeScript + Markdown + Pagefind（支持可选 Algolia 增强）

## 常用命令

```bash
# 1. 安装依赖
npm install

# 2. 本地开发预览（http://localhost:5173/）
npm run dev

# 3. 生产构建（SSG 静态 HTML + sitemap.xml + robots.txt + rss.xml + .htaccess + _headers + Pagefind 搜索索引）
npm run build

# 4. 本地预览生产构建产物（http://localhost:4173/）
npm run preview

# 5. 全站 SEO 技术与死链/Schema 校验
npm run check

# 6. 有效正文统计、孤立页与站内相似度查重审计
npm run audit

# 7. IndexNow 干跑 / 正式提交（需提供真实 INDEXNOW_KEY）
INDEXNOW_KEY=你的真实Key npm run indexnow
INDEXNOW_KEY=你的真实Key npm run indexnow -- --submit
```

## Apache 静态部署

1. 执行 `npm run build`，将 `docs/.vitepress/dist/` 内所有文件（含自动生成的 `.htaccess`）上传至站点根目录。
2. 确保 Apache 已启用 `mod_rewrite`、`mod_headers`、`mod_deflate`、`mod_expires` 模块，并配置有效 HTTPS 证书。
3. 本构建默认已配置强制 HTTPS 301、规范尾斜线、404 自定义页、安全响应头与静态资源长缓存。

## Cloudflare Pages 部署

- **Build command**：`npm run build`
- **Build output directory**：`docs/.vitepress/dist`
- **Node.js version**：`20` 或 `22` / `24`
- 构建会自动生成 `_headers` 安全头与缓存策略；如使用可选 Algolia 搜索，请在环境变量中设置真实 `ALGOLIA_APP_ID`、`ALGOLIA_API_KEY`、`ALGOLIA_INDEX_NAME`（未配置时自动采用免费的 Pagefind 全文索引）。

## IndexNow 与站长平台验证

- **Bing Webmaster Tools / Google Search Console**：在环境变量中配置 `VITE_BING_VERIFICATION` 或 `VITE_GSC_VERIFICATION` 后重新构建即可自动写入 meta 验证标签。
- **IndexNow**：设置真实 `INDEXNOW_KEY` 后构建会自动在站点根目录生成 `<KEY>.txt` 校验文件；确认生产部署可 HTTPS 访问 `<KEY>.txt` 后再执行 `--submit`。
- **注意**：未经授权请勿自动推送到生产域名；提交成功仅代表搜索引擎接收通知，不等于必然收录。
