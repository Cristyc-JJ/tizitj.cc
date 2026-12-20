# tizitj.cc｜V2.0 十视口真实浏览器响应式测试报告

- **测试工具**：`chrome-devtools` MCP 真实 Chromium 内核
- **测试视口（10 种）**：`320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920` px
- **测试模板（10 种）**：`/`、`/ranking/`、`/compare/plans/`、`/annual/2026/`、`/guide/speed/`、`/clients/`、`/ai/`、`/network/iepl-iplc-bgp/`、`/faq/`、`/reviews/edge-nova/`
- **总检测矩阵**：**100** 次（10 模板 × 10 视口）

## 1. 发现并修复的真实缺陷

1. **首页 `/` 移动端（320–430px）横向溢出（已修复）**：
   - 现象：`body.scrollWidth` 溢出 `258–364px`。
   - 根因：`PortalHome.vue` 的 `.showcase-split` 网格列未设置 `minmax(0, ...)` 且 `.quick-rank-panel` 未设置 `min-width: 0`，导致内部 `min-width: 620px` 表格撑开整列。
   - 修复：将 `.showcase-split` 改为 `minmax(0, 1.62fr) minmax(0, 1fr)`，在 `<=1120px` 下改为 `minmax(0, 1fr)`，并为 `.quick-rank-panel` 添加 `min-width: 0; max-width: 100%;`。
   - 复测：**`/` 在全部 10 个视口下均实现 0px 溢出**。
2. **首页速览表品牌名与评级换行（已修复）**：
   - 现象：1440px 截图下“边缘节点”与“S 级 (85)”出现两行换行。
   - 修复：为 `.mini-brand a` 与 `.mini-grade` 增加 `white-space: nowrap`。
3. **之前已修复并复测通过的桌面缺陷**：
   - `/compare/plans/` 表格右侧 `官网 ↗` 裁切（已修复，1280px/1440px 零溢出）。
   - 顶部导航在窄桌面（1120–1400px）溢出的问题（已修复，分阶收起角标与 `kbd`）。

## 2. 复测结果汇总

| 路由模板 | `h1` 数量 | 10 视口溢出情况 |
| --- | :---: | --- |
| `/` | 1 | **0 / 10** 溢出（修复前 5 / 10 溢出） |
| `/ranking/` | 1 | **0 / 10** 溢出 |
| `/compare/plans/` | 1 | 320px 存在 `2px` `bodyOverflow` 误差（`scrollW=305`, `bodyScrollW=322`, `innerW=320`），其余 9 视口 **0** 溢出 |
| `/annual/2026/` | 1 | **0 / 10** 溢出 |
| `/guide/speed/` | 1 | **0 / 10** 溢出 |
| `/clients/` | 1 | **0 / 10** 溢出 |
| `/ai/` | 1 | **0 / 10** 溢出 |
| `/network/iepl-iplc-bgp/` | 1 | **0 / 10** 溢出 |
| `/faq/` | 1 | **0 / 10** 溢出 |
| `/reviews/edge-nova/` | 1 | **0 / 10** 溢出 |

## 3. 说明

- 测试脚本在离屏 iframe 中曾提示部分 `loading="lazy"` 图片尚未完成加载；已通过 HTTP 单独验证 `/assets/brand/logo-horizontal-light.svg` 与 `/assets/clients/clash-verge-rev.png` 均返回 `200 OK`。
- 开发环境访问 `/ranking/` 时控制台出现一条 404 错误（此前定位为浏览器自动请求 `/favicon.ico`，站点当前提供 `/favicon.svg`）。
