# tizitj.cc｜V2.0 关键词与 URL 归属映射报告

- **单一数据源**：`docs/.vitepress/theme/data/keyword-map.ts`（**17** 条结构化核心主词映射）
- **规划原则**：每个核心主关键词仅指定一个主要承载 URL，避免站内互抢排名（关键词蚕食）。

## 1. 核心承载 URL 矩阵（节选）

| 主关键词 | 承载 URL | 搜索意图类型 |
| --- | --- | --- |
| 梯子推荐 | `/` | 综合选购导航 |
| 梯子推荐排行榜 | `/ranking/` | 综合选购导航 |
| 2026 梯子推荐 / 2026 年度梯子总结 | `/annual/2026/` | 时效总结前瞻 |
| 2027 梯子推荐 / 2027 梯子前瞻 | `/annual/2027/` | 时效总结前瞻 |
| 好用梯子推荐 | `/guide/easy-to-use/` | 细分场景对比 |
| 稳定梯子推荐 | `/guide/stability/` | 细分场景对比 |
| 高速梯子推荐 | `/guide/speed/` | 细分场景对比 |
| 便宜梯子推荐 | `/guide/budget/` | 细分场景对比 |
| 性价比梯子推荐 | `/compare/value/` | 细分场景对比 |
| 梯子套餐对比 | `/compare/plans/` | 细分场景对比 |
| 机场推荐 | `/airport/` | 细分场景对比 |
| 品牌评测中心 / 边缘节点等 12 家品牌 | `/reviews/` 及 `/reviews/{slug}/` | 单品牌核验 |
| 官方客户端中心（10 款客户端/内核） | `/clients/` 及子教程 | 客户端与技术排障 |
| AI 工具网络中心（8 大平台） | `/ai/` 及子排障 | 客户端与技术排障 |
| 网络技术与排障百科 | `/network/` 及子文章 | 客户端与技术排障 |
| 梯子常见问题库 | `/faq/` | 综合选购导航 |

> 完整 17 条结构化字段（含 `secondaryKeywords`、`parentHub`、`internalLinkTargets`、`differentiationAsset`、`evidenceSource`、`updateSchedule`）请直接查阅 [keyword-map.ts](file:///c:/Users/Administrator/Desktop/tizitj.cc/docs/.vitepress/theme/data/keyword-map.ts)。

## 2. 待补齐项

- 其余长尾专题文章（如 `/network/` 与 `/compare/` 子文章）目前通过 Frontmatter `title`/`description` 独立承接唯一意图，尚未全部回填进 `keyword-map.ts`，后续版本可按需扩展为全站 72 页完整台账。
