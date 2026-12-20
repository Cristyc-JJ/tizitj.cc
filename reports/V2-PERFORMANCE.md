# tizitj.cc｜V2.0 构建产物与性能基线报告

> 严格区分**实验室构建资产统计**与**真实用户现场数据（CrUX/CWV）**。本项目尚未上线且无真实流量数据，**严禁伪造 LCP / CLS / INP 通过值**。

## 1. 生产构建产物实测（`docs/.vitepress/dist`）

- **构建耗时**：`vitepress build docs` **`3.19s`**，Pagefind 索引 **`0.664s`**
- **产物文件总数**：**378** 个
- **总产物体积**：**6,622 KB**（约 6.47 MB，含全站 72 个静态 HTML 与 Pagefind 索引）

| 扩展名 | 体积 (KB) | 说明 |
| --- | ---: | --- |
| `.html` | 3,066 | 72 个静态可索引 HTML + `404.html` |
| `.js` | 1,917 | 按路由拆分的 VitePress / Vue 组件 chunk |
| `.pf_index` | 725 | Pagefind 中文全文索引分片 |
| `.pf_fragment` | 401 | Pagefind 搜索摘要分片 |
| `.css` | 142 | 光学棱镜 Design Tokens 与组件样式 |
| `.png` | 117 | 客户端/品牌真实图标 |
| `.webp` | 77 | 12 家品牌真实 Logo（优化为 WebP） |
| `.pagefind` | 54 | Pagefind 元数据 |
| `.jpg` | 37 | 少量官方应用商店原始图标 |
| `.xml` | 34 | `sitemap.xml` 与 `rss.xml` |

## 2. 已落地的性能与体验优化

- 静态 SSG 输出，核心正文与榜单无需等待客户端 JS 水合即可在初始 HTML 中读取。
- 动画严格限定为 `transform` 与 `opacity`，并内置 `prefers-reduced-motion` 自动降级。
- 图片显式声明宽高与 `loading="lazy"`，避免不必要的首屏阻塞。
- 已配置 Apache `.htaccess` 与 Cloudflare Pages `_headers`（静态资源缓存与压缩规则）。

## 3. 待上线后采集的指标

- 上线后需通过 Google Search Console / PageSpeed Insights / Cloudflare Web Analytics 采集真实用户 `LCP (≤2.5s)`、`CLS (≤0.1)`、`INP (≤200ms)` 现场数据。
