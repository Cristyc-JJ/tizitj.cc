---
layout: KnowledgeLayout
categoryLabel: 代理内核与生态 · 客户端专题
seoTitle: sing-box 与常见代理客户端的关系｜SRS 规则集与 Mihomo 对比
title: sing-box 与常见代理客户端的关系｜SRS 规则集与 Mihomo 对比
h1: sing-box 与常见代理客户端的关系：新一代通用代理内核全景解析
breadcrumbTitle: sing-box 与客户端关系
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
description: 厘清 sing-box 官方内核与 Hiddify、NekoBox、v2rayN TUN 模式、Karing 等客户端的依赖关系，并对比 sing-box JSON 与 Mihomo YAML 两大生态的技术侧重。
faqs:
  - q: "sing-box 和 Mihomo 谁更快？普通用户该怎么选？"
    a: "在同一条优质 IPLC/IEPL 专线节点上，两者转发吞吐差异微乎其微，决定网速上限的主要是服务商线路质量与本地宽带。选型只看你习惯哪套订阅与外壳：机场原生给 Clash YAML 就用 Mihomo 系（Clash Verge Rev / FlClash）；偏爱 Hiddify 极简一键或 NekoBox 链式代理就用 sing-box 系。"
  - q: "sing-box 升级大版本后旧配置文件报错无法启动怎么办？"
    a: "sing-box 团队为了保持代码架构整洁，会在大版本迭代中移除已弃用的旧 JSON 字段。普通用户只需等待自己使用的图形外壳（如 Hiddify / v2rayN）发布同步适配版后再升级，避免手动盲目替换内核二进制文件。"
related:
  - title: "Mihomo 内核解析与生态关系"
    href: "/clients/mihomo/"
    reason: "横向对比两大主流开源规则代理引擎"
  - title: "Hiddify 客户端全平台使用指南"
    href: "/clients/hiddify/"
    reason: "零门槛体验 sing-box 核心的最佳全平台开源外壳"
  - title: "v2rayN 客户端完整使用说明"
    href: "/clients/v2rayn/"
    reason: "了解 v2rayN 如何调度 sing-box 实现桌面 TUN 模式与 Hysteria2 协议"
---

如果说 `Mihomo` 代表了 Clash YAML 规则生态的集大成者，那么由 `SagerNet` 团队开发的 **`sing-box`** 则是另一座现代开源代理技术的基石。很多用户并不直接接触 sing-box 的命令行 JSON 配置，但你手机或电脑里的多款主力软件，底层其实都在默默运行着它。

## 一、哪些主流客户端背后运行着 `sing-box`？

| 客户端名称 | 所在平台 | 调用 `sing-box` 的方式 |
| :--- | :--- | :--- |
| **[Hiddify](/clients/hiddify/)** | Win / Mac / Linux / Android / iOS | 全平台唯一核心引擎，自动将 Clash/V2Ray 订阅转换编译为 sing-box 配置运行 |
| **[v2rayN 7.x](/clients/v2rayn/)** | Windows / Linux / macOS | 模块化副核：负责驱动桌面 **TUN 虚拟网卡模式** 以及解析 `Hysteria2` / `TUIC` 协议 |
| **NekoBox for Android** | Android | 主核心引擎，发挥其极强的链式代理（Detour）与路由调试能力 |
| **sing-box VT / SFM / SFA** | iOS / tvOS / macOS / Android | 官方出品的轻量原生图形壳（需服务商提供原生 sing-box JSON 订阅或自建配置） |

## 二、sing-box 与 Mihomo 两大内核的技术特征对照

| 技术特性 | `sing-box` | `Mihomo` (原 Clash.Meta) |
| :--- | :--- | :--- |
| **配置文件格式** | 严格结构化 **JSON** | 人类阅读友好的 **YAML** |
| **规则集格式** | 高效二进制 **`.srs`**（解析极快、省内存） | `.mrs` 二进制 / `.yaml` / `.list` 规则集 |
| **内置 TUN 协议栈** | `system` / `gvisor` / `mixed`（行业标杆级性能） | `system` / `gvisor` / `mixed`（同样成熟） |
| **机场原生订阅普及度** | 逐步上升（常配合 Hiddify 自动兼容） | **中文专线机场事实默认标准** |
