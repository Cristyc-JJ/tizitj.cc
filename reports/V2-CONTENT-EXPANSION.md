# tizitj.cc｜V2.0 内容资产盘点报告

- **统计脚本**：`node scripts/audit-content.mjs`
- **基准时间**：2026-12-20
- **可索引页面总数**：**72** 页（不含 `404.md`）
- **有效中文字符总量**：**95,203** CJK 字符（剔除 Frontmatter、代码块、URL 与非中文符号）
- **单页均值**：**1,322** CJK 字符

## 1. 页面集群分布

- 核心门户与专题：`/`、`/ranking/`、`/annual/2026/`、`/annual/2027/`、`/reviews/`、`/about/`、`/faq/`、`/airport/`（8 页）
- 品牌深度档案：`/reviews/{12 家品牌 slug}/`（12 页）
- 选购指南：`/guide/` 下 8 页（含 `complete-selection-guide`、`beginner-first-buy`、`easy-to-use`、`stability`、`speed`、`budget`、`how-to-evaluate-rankings`、`pre-purchase-checklist`）
- 套餐对比与成本研究：`/compare/` 下 9 页（含 `plans`、`value`、`coupon-calculation-guide`、`100gb-real-cost`、`annual-vs-monthly`、`monthly-traffic-estimation`、`low-price-traps`、`renewal-reset-rules`、`multi-device-rules`）
- 官方客户端中心：`/clients/` + 9 篇教程与内核解析（10 页）
- AI 工具与网络：`/ai/` + 8 篇连接与排障指南（9 页）
- 网络工程与排障：`/network/` + 15 篇科普与排障（16 页）

## 2. 低于 900 CJK 字符的短篇/枢纽页面清单（27 页）

> 以下页面字数偏短主要因为部分页面属于工具承载页、内核/客户端简明卡片页或 V2.0 新补齐的路由页。遵循“不以 AI 重复扩写灌水”的原则，此处如实记录供后续迭代补充真实核验与操作记录。

| URL | 有效 CJK 字符 | URL | 有效 CJK 字符 |
| --- | ---: | --- | ---: |
| `/clients/sing-box/` | 311 | `/guide/beginner-first-buy/` | 605 |
| `/clients/flclash/` | 325 | `/guide/budget/` | 606 |
| `/guide/pre-purchase-checklist/` | 341 | `/compare/low-price-traps/` | 624 |
| `/ai/deepseek-network-guide/` | 363 | `/guide/speed/` | 668 |
| `/compare/coupon-calculation-guide/` | 369 | `/airport/` | 719 |
| `/ai/multi-ai-client-config/` | 374 | `/guide/how-to-evaluate-rankings/` | 776 |
| `/clients/mihomo/` | 384 | `/reviews/shenxing/` | 779 |
| `/network/mobile-vs-desktop-troubleshoot/` | 403 | `/guide/easy-to-use/` | 798 |
| `/clients/hiddify/` | 425 | `/reviews/liulianyun/` | 815 |
| `/network/bgp-vs-relay/` | 429 | `/reviews/huanqiuti/` | 820 |
| `/network/connected-no-internet/` | 436 | `/reviews/dalaoyun/` | 851 |
| `/network/auto-select-node-principle/` | 469 | `/guide/stability/` | 874 |
| `/compare/monthly-traffic-estimation/` | 476 | | |
| `/compare/renewal-reset-rules/` | 554 | | |
| `/compare/multi-device-rules/` | 585 | | |

## 3. 商业信息口径核验

- **边缘节点**（唯一商业主推）严格区分以下两类价格口径：
  - **限时体验月付**：`¥15/月`（真实月付）
  - **年付优惠套餐（45GB/月）**：标价 `¥89/年`，叠 8 折券 `xk808` 实付约 `¥71.2/年`，显式披露为 **`~¥5.9/月` 年付用券月均折算价，非真实月付套餐**
  - 套餐顺序全站固定为 **月付 → 年付 → 一次性**。
