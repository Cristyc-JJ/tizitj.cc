---
layout: KnowledgeLayout
categoryLabel: 节点与线路研究 · 策略组原理
seoTitle: 线路切换与自动选择节点的原理｜URL-Test、Fallback 与 Select 区别
title: 线路切换与自动选择节点的原理｜URL-Test、Fallback 与 Select 区别
h1: 代理客户端自动选择节点（URL-Test / Fallback / Load-Balance）的原理与避坑
breadcrumbTitle: 自动选择节点原理
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
description: 深度解析 Clash Verge Rev / Mihomo / Stash / Shadowrocket 中 Select、URL-Test、Fallback 与 Load-Balance 四种策略组的工作机理，解释为什么 AI 账号绝对不能放进自动测速组。
faqs:
  - q: "把所有节点放进 Load-Balance（负载均衡）组里，网速会叠加变两倍吗？"
    a: "不会！负载均衡只是把你的不同网页请求轮流分摊到不同节点的 IP 上，无法让同一个文件下载突破单节点带宽上限；更糟糕的是，访问银行、Claude 或 ChatGPT 时每个子请求来自不同国家 IP 会瞬间触发异地风控踢下线。普通用户日常请远离 load-balance。"
  - q: "URL-Test 和 Fallback 有什么实质区别？"
    a: "URL-Test 是“谁延迟最低就切给谁”（会因为 3–5 毫秒的微小波动频繁跳节点）；Fallback 是“严格排在第一名的主节点只要还能通，死也不换，只有主节点彻底 Timeout 断死了才按顺序切向第二名”。因此稳定性优先与 AI 会话更适合 Select 或同国 Fallback。"
related:
  - title: "Claude 访问问题与为什么必须关闭自动跳节点"
    href: "/ai/claude-access-account-guide/"
    reason: "实操演示如何用 Select 固定单一出口降低 AI 风控概率"
  - title: "节点地区与网络访问体验的关系"
    href: "/network/region-selection-experience/"
    reason: "合理拆分香港日常组与日/新/美 AI 专属策略组"
  - title: "节点数量多是否代表使用体验更好"
    href: "/network/node-count-myth/"
    reason: "了解节点过多时频繁后台 URL-Test 测速带来的开销与流量消耗"
---

打开任何一款现代规则代理客户端（[Clash Verge Rev](/clients/clash-verge-rev/)、[Stash](/clients/stash/)、[FlClash](/clients/flclash/) 或 [Shadowrocket](/clients/shadowrocket/)），策略组里常见的四种类型决定了你的流量什么时候换节点、怎么换节点。

## 一、四种核心策略组工作机理与适用场景对照表

| 策略组类型 | 自动切换逻辑 | 出口 IP 稳定性 | 最适合放在什么业务里？ | 严禁用于什么场景？ |
| :--- | :--- | :-: | :--- | :--- |
| **`Select`（手动选择）** | **永不自动切换**，严格按你点选的节点走 | **最高（完全恒定）** | **Claude / ChatGPT / Gemini 专属组**、主日常主力线 | 节点临时维护时需手动切一下 |
| **`Fallback`（故障转移）** | 从上到下排好顺序：**主节点活着就不换**，断了才切备选 | **高** | **双入口容灾**、重要远程办公会议（建议仅放**同一国家**节点） | 不要把港、日、美混在一个 Fallback 里 |
| **`URL-Test`（自动测速）** | 每隔 `interval` 秒测速，谁比当前快超过 `tolerance` 阈值就切谁 | 低（易跨区波动） | 普通匿名搜索、查开源文档、看无地域强绑定网页 | **严禁放 AI 账户与海外支付后台** |
| **`Load-Balance`（负载均衡）** | 按请求轮询或哈希分摊到多个节点并发出口 | **极低** | 仅限爬虫/分布式无状态测试等专业开发场景 | **普通个人日常全场景不建议使用** |

## 二、消除无意义频繁跳节点的两条调优参数

如果你确实喜欢用 `URL-Test` 省心跑常规浏览组，请留意配置中的两个隐藏参数：
- **`tolerance`（容忍阈值，单位 ms）**：建议设在 `50ms – 100ms`（避免因为香港 01 是 `38ms`、香港 02 是 `34ms` 这种无意义的 4 毫秒误差就开始来回横跳断开你的长连接）；
- **`interval`（检测周期，单位秒）**：建议设在 `300 – 600` 秒（5–10 分钟一次），既能及时发现死节点，又避免每隔几秒就在后台疯狂向几十个节点发探针耗电耗流量。
