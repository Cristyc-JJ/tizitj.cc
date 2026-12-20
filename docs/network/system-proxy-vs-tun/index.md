---
layout: KnowledgeLayout
categoryLabel: 客户端与网络知识 · D26
seoTitle: 系统代理与 TUN 模式的区别｜应用接管范围、终端 CLI 与分流选择指南
title: 系统代理与 TUN 模式的区别｜应用接管范围、终端 CLI 与分流选择指南
h1: 系统代理（System Proxy）与虚拟网卡（TUN 模式）的底层区别及混合使用指南
breadcrumbTitle: 系统代理与 TUN 模式区别
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
description: 为什么开了梯子后 Chrome 能上外网，但 PowerShell/Git/Python 命令行、桌面独立软件或游戏却完全连不上？从 OSI 网络层级对比系统代理与 TUN 虚拟网卡的工作原理与接管范围。
faqs:
  - q: "既然 TUN 模式什么软件都能接管，我平时一直只开 TUN 模式、关掉系统代理可以吗？"
    a: "技术上完全可以（手机上的小火箭和 FlClash 本质上就一直运行在系统级 TUN 虚拟网卡模式下）；但在桌面端电脑上，日常仅浏览网页时单开「系统代理」无需管理员提权、不拦截底层局域网广播与游戏反作弊驱动，CPU 开销最轻。推荐“日常常驻系统代理，打开终端写代码或运行不听话的独立软件时一键叠加开启 TUN 模式”。"
  - q: "同时把客户端里的「系统代理」和「TUN 模式」两个开关都打开会冲突耗双倍流量吗？"
    a: "不会耗双倍流量，也不会冲突！在 Clash Verge Rev（Mihomo）与 v2rayN 等现代客户端中，当两者同时开启时：遵从系统代理的浏览器会直接走本地 HTTP/SOCKS 端口（省去一次虚拟网卡 IP 包拆装开销），而不遵从系统代理的命令行和独立软件则由底层的 TUN 虚拟网卡兜底捕获，反而是一种非常丝滑的互补组合。"
related:
  - title: "Clash Verge Rev 官方安装与 Service Mode 服务模式开启教程"
    href: "/clients/clash-verge-rev/"
    reason: "手把手完成桌面端开启 TUN 虚拟网卡所需的服务模式授权"
  - title: "Gemini 与 Google AI Studio 终端 API 调用排障"
    href: "/ai/gemini-ai-studio-requirements/"
    reason: "查看因未开 TUN 导致本地 Python/Node 脚本调不通海外 API 的典型实战案例"
  - title: "v2rayN 客户端完整使用说明"
    href: "/clients/v2rayn/"
    reason: "了解在 Windows 上以管理员权限启用 sing-box TUN 内核的步骤"
---

在桌面电脑（Windows、macOS、Linux）上使用代理客户端时，几乎每一位进阶用户和开发者都会撞上同一个经典困惑：**“我的代理软件明明已经连上了节点，Chrome 浏览器打开 Google 和 ChatGPT 飞快；为什么切到黑色的终端窗口执行 `git clone`、`npm install`、`pip install`、运行 Python 调 API，或者打开某款独立桌面客户端时，却直接报连接超时？”**

解开这个谜团的钥匙，就在于搞懂代理客户端主界面上并排摆放的那两个核心开关——**「系统代理（System Proxy）」** 与 **「TUN 模式（虚拟网卡）」** 究竟工作在操作系统的哪一层。

## 一、工作原理本质对比：“礼貌的建议告示牌” vs “强制接管的收费站”

### 1. 系统代理（System Proxy）—— 工作在 OSI 应用层（Layer 7 / 会话层）
当你打开客户端的「系统代理」开关时，客户端其实只做了一件极其温和的事：往 Windows 注册表（`Internet Settings`）或 macOS 网络偏好设置里写了一行配置——*“各位应用程序请注意，本地 `127.0.0.1:7897` 端口有一个 HTTP/SOCKS5 代理服务”*。
- **核心局限**：操作系统**从不强制**任何软件遵守这行配置！像 Chrome、Edge、Safari 这类老实读取系统设置的浏览器会主动把流量送过去；但绝大多数跨平台命令行工具（`curl`、`git`、`python`、`node`、`ssh`）、Docker 守护进程、Windows UWP 沙盒应用以及几乎全部 PC 独立游戏客户端，天生就**完全无视**系统代理设置，继续顺着你的物理网卡直接裸连公网。

### 2. TUN 模式（Network Tunnel 虚拟网卡）—— 工作在 OSI 网络层（Layer 3 IP 层）
当你授权安装服务模式并打开「TUN 模式」开关时，代理内核（Mihomo 或 sing-box）会在你的操作系统底层直接安装一张名为 `Meta` 或 `sing-tun` 的 **虚拟网络适配器**，并修改系统全局路由表将其设为高优先级默认网关。
- **核心威力**：此时电脑里运行的**任何一个软件进程**，不管它认不认识代理、有没有提供代理设置框，只要它试图往外网发出一颗 TCP 或 UDP IP 数据包，操作系统内核都会在最底层直接把这颗 IP 包塞进虚拟网卡隧道，交由代理内核配合 Fake-IP DNS 按你的分流规则精准裁决（国内 IP 直接放行回物理网卡，海外目标无缝加密送入梯子专线）。

## 二、常见桌面软件与开发工具流量接管范围对照表

不确定你手头正在用的软件需不需要开 TUN？直接查这张工程实测表：

| 软件 / 进程类别 | 典型代表应用 | 仅开「系统代理」能否接管？ | 开启「TUN 模式」能否接管？ | 替代轻量方案（不开 TUN 时） |
| :--- | :--- | :-: | :-: | :--- |
| **主流现代网页浏览器** | Chrome、Edge、Brave、Safari、Firefox(默认系统设置) | **能 (100%)** | **能 (100%)** | 默认系统代理即是最佳形态 |
| **终端包管理器与 Git** | `git clone (HTTPS)`、`npm`、`pnpm`、`pip`、`cargo` | **不能（默认裸连超时）** | **能** | 单独执行 `git config --global http.proxy` 或注入 `HTTPS_PROXY` 环境变量 |
| **Git SSH (22 端口)** | `git@github.com:...`、`ssh user@server` | **不能（HTTP 代理不管 SSH）** | **能** | 在 `~/.ssh/config` 中配置 `ProxyCommand` 走本地 SOCKS5 端口 |
| **AI 编程助手与本地 SDK** | Claude Code CLI、Python/Node `fetch` 调 OpenAI/Gemini API | **大多不能（Node 原生 fetch 默认忽略）** | **能（最省心）** | IDE 插件需在 IDE 内部搜 Proxy 设置；CLI 强烈建议直接开 TUN |
| **独立桌面通讯与协作 App** | Telegram Desktop、Discord 语音、Notion、Figma 桌面版 | 部分仅网页壳生效，**Discord 语音 UDP 常不通** | **能（含 UDP 语音）** | Telegram 可在软件内置连接设置手填本地 SOCKS5 `127.0.0.1:端口` |
| **Windows UWP / 微软商店应用** | Microsoft Store 下载、自带邮件日历、Xbox PC App | **不能（UWP Loopback 沙盒阻止访问 127.0.0.1）** | **能** | 使用客户端内置的「UWP 回环解除工具」豁免对应应用 |
| **PC 独立游戏客户端** | Steam 商店网页 vs 游戏联机本体 UDP | 商店网页能，**联机本体 UDP 不能** | **能（注意反作弊）** | *警告：部分带内核级反作弊的国服竞技网游运行时建议关闭 TUN* |

## 三、开启桌面 TUN 模式的三大注意事项与排障技巧

虽然 TUN 模式功能强大，但在桌面端启用时有三个关键细节需要留心，以免踩坑：

1. **必须授予管理员权限或安装 Service Mode（服务模式）**：
   - 普通用户权限进程无权在操作系统内创建虚拟网卡和改写全局路由表。在 [Clash Verge Rev](/clients/clash-verge-rev/) 中，请先进入「设置 -> TUN 模式右侧小盾牌/扳手 -> 安装服务模式（Service Mode）」授权一次系统后台服务，此后无需每次弹 UAC 框即可秒开秒关 TUN；在 [v2rayN](/clients/v2rayn/) 中则必须右键选择「以管理员身份运行」。
2. **网络栈（Stack）怎么选：`System`、`gVisor` 还是 `Mixed`？**
   - 在 Mihomo 与 sing-box 的 TUN 配置里通常提供三种协议栈：
     - **`Mixed`（推荐默认首选）**：TCP 流量走高性能 `System` 内核栈（吞吐极高、CPU 占用低），UDP 流量走兼容性稳健的用户态 `gVisor` 栈，兼顾速度与稳定性；
     - **`gVisor`**：纯用户态协议栈，隔离性与兼容性最好，如果在某些特殊企业防火墙电脑上用 `System` 栈出现蓝屏或死锁，切回 `gVisor` 最稳。
3. **遇到公司内网 OA / 局域网打印机 / WSL2 子系统连不上怎么处理？**
   - 开启 TUN 后如果发现公司内网 `10.x.x.x` 或 `172.16.x.x` 的私有域名打不开了，说明公司内网 DNS 被虚拟网卡的 Fake-IP 接管了。只需在客户端 TUN / DNS 设置的 `fake-ip-filter`（Fake-IP 排除列表）或 `inet4-route-exclude-address` 中把公司内网域名后缀（如 `+.corp.company.com`）与私有网段排除直连即可恢复。
