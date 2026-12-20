---
layout: TutorialLayout
clientSlug: hiddify
seoTitle: Hiddify 客户端使用指南｜全平台免费开源 sing-box 代理安装与导入教程
title: Hiddify 客户端使用指南｜全平台免费开源 sing-box 代理安装与导入教程
h1: Hiddify 客户端全平台使用指南：免费开源、自动识别订阅与一键分流设置
breadcrumbTitle: Hiddify 使用指南
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
description: 面向 Windows、macOS、Linux、iOS 与 Android 五端用户的 Hiddify 官方客户端指南：详解如何从 GitHub 或 App Store 获取正版、从剪贴板导入订阅、设置地区为中国以防止国内变慢。
howToName: "如何在多平台安装官方 Hiddify 并正确导入梯子订阅"
howToSteps:
  - name: "按操作系统从官方源下载 Hiddify"
    text: "桌面端与 Android 从 github.com/hiddify/hiddify-app/releases 下载对应架构安装包；iOS 可从非国区 App Store 搜索官方 Hiddify 免费获取。"
  - name: "从剪贴板添加订阅链接"
    text: "复制服务商提供的 Clash、V2Ray 或 sing-box 订阅链接，点击首页右上角「+ 新配置 -> 从剪贴板添加」。"
  - name: "将分流地区设为中国（cn）"
    text: "在设置 -> 配置选项中确认「地区（Region）」为中国，确保国内网站与微信淘宝走本地直连。"
  - name: "一键点击中央大圆钮连接"
    text: "返回首页点击中央连接按钮，首次启用按系统提示授权网络权限即可开始使用。"
faqs:
  - q: "Hiddify 和 Clash Verge Rev、FlClash 相比最突出的优点是什么？"
    a: "Hiddify 是少数用同一套极简开源界面同时覆盖 Windows、macOS、Linux、Android 和外区 iOS App Store 五大平台的免费客户端（底层驱动为 sing-box），大圆钮一键启停，对零基础新手和跨多系统家庭最友好。"
  - q: "为什么用 Hiddify 连上后国内网站反而变慢了？"
    a: "最常见原因是首次安装向导里没有把「地区（Region）」选成「中国（cn）」，默认「其他（other）」会把所有国内网站也一并走海外代理转发。进入设置将地区改为中国后断开重连即可恢复国内直连。"
related:
  - title: "官方代理客户端与底层内核中心"
    href: "/clients/"
    reason: "对比 Hiddify 与其他 9 款官方客户端及内核的系统兼容性"
  - title: "sing-box 与常见代理客户端的关系"
    href: "/clients/sing-box/"
    reason: "了解 Hiddify 背后的新一代通用代理核心引擎"
  - title: "Android 梯子客户端选型与后台保活指南"
    href: "/clients/android-compatibility/"
    reason: "解决安卓手机锁屏断连与 arm64 APK 选择问题"
---

如果你既想给零基础新手或家人找一个“没有密密麻麻策略组选项、点一个大按钮就能上网”的工具，又希望它在 Windows、macOS、iPhone、Android 上全都是免费开源的官方版本，**Hiddify（`hiddify-app`）** 是目前生态中极少数同时满足这两点的跨平台客户端。

## 一、Hiddify 在客户端矩阵中的独特定位

| 评估维度 | Hiddify (`sing-box` 驱动) | Clash Verge Rev (`Mihomo`) | Shadowrocket (`iOS`) |
| :--- | :--- | :--- | :--- |
| **支持平台** | **Win / Mac / Linux / Android / iOS** | Win / Mac / Linux | iOS / Apple Silicon Mac / tvOS |
| **授权费用** | **全平台 100% 免费开源 (GPL-3.0)** | 免费开源 (GPL-3.0) | App Store $2.99 买断 |
| **上手难度** | **极低（大圆钮一键启停）** | 低（适合桌面规则玩家） | 中（规则玩法丰富） |
| **订阅格式兼容** | 自动识别 Clash / V2Ray / sing-box | 原生 Clash / Mihomo YAML | 兼容 Base64 / YAML / SIP008 |

## 二、官方正版获取与架构选包清单

1. **GitHub 官方仓库**：`https://github.com/hiddify/hiddify-app/releases`
   - Windows 64 位电脑：选 `Hiddify-Windows-Setup-x64.Msix` 或 `.exe`；
   - macOS 电脑：Apple M 系列芯片与 Intel 通用选官方 `.dmg`；
   - Android 手机：现代 64 位手机选 `Hiddify-Android-arm64.apk`。
2. **iOS / iPadOS 官方商店**：非中国大陆区 App Store 搜索 `Hiddify Proxy & VPN`（App ID：`6596777532`），免费下载无内购。

## 三、新手必改的一项关键设置：确认「地区」为 `中国（cn）`

安装完毕导入订阅后，在点击大圆钮之前，请先进入左侧/底部 **「设置 -> 配置选项（Config Options）」**，核对 **「地区（Region）」** 是否设为 **`中国（cn）`**。

- **原因**：Hiddify 面向全球多国用户发布，若保留默认全局地区，它会把淘宝、微信、B 站和国产 [DeepSeek](/ai/deepseek-network-guide/) 统统送去海外节点绕远路，既卡顿又白烧套餐流量。设为 `中国（cn）` 后即自动启用国内外智能分流。
- **进阶模式**：默认「系统代理」满足桌面浏览器日常浏览；需要让命令行工具或独立桌面软件走代理时，在设置中把「服务模式」切换为 **`VPN (TUN)`**（Windows 需管理员权限，见《[系统代理与 TUN 模式区别](/network/system-proxy-vs-tun/)》）。
