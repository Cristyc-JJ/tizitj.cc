---
layout: KnowledgeLayout
schemaType: hub
isArticle: false
categoryLabel: 官方客户端与内核中心
breadcrumbTitle: 官方客户端中心
title: 官方代理客户端与内核中心｜Windows / macOS / iOS / Android 正版入口
h1: 官方代理客户端与代理内核中心（正版仓库溯源）
description: 汇总 Clash Verge Rev、Shadowrocket、Stash、v2rayN、v2rayNG、Hiddify、FlClash、NekoBox 八款图形代理客户端与 Mihomo、sing-box 两大底层代理内核的官方 GitHub 仓库与 App Store 正版入口，提供选型决策总表与防仿冒验真指南。
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
itemListName: 官方代理客户端与底层内核正版索引
itemList:
  - name: Clash Verge Rev 安装与使用教程
    url: /clients/clash-verge-rev/
  - name: Shadowrocket 官方获取与订阅配置指南
    url: /clients/shadowrocket/
  - name: Stash 原生 Clash 语法与 iCloud 同步指南
    url: /clients/stash/
  - name: v2rayN 7.x 跨平台双内核完整教程
    url: /clients/v2rayn/
  - name: Android 四大开源客户端选型与后台保活指南
    url: /clients/android-compatibility/
faqs:
  - q: 为什么安装了 Mihomo 或 sing-box 命令行程序后双击只闪出黑色窗口，没有图形操作界面？
    a: Mihomo 与 sing-box（命令行版）本质上是「底层代理内核」，只负责解析协议、执行路由分流和开放本地端口或 RESTful 控制接口，自身不包含桌面图形外壳。普通电脑与安卓手机用户应安装内置了这些内核的「图形代理客户端」，例如桌面端安装 Clash Verge Rev 或 v2rayN，安卓端安装 FlClash 或 Hiddify。
  - q: 在搜索引擎搜索客户端名称时排在第一位的“某某中文官网”安全吗？
    a: 绝大多数带有“中文网”“绿色下载站”“安卓版小火箭”字样的搜索结果及竞价广告均为第三方篡改或仿冒站点，存在剪贴板劫持、植入木马甚至窃取订阅凭证的高危风险。开源客户端只应从本文核验的 GitHub 官方仓库 Releases 页面下载，iOS 闭源买断软件只应从非中国大陆区 Apple App Store 官方商店获取。
  - q: 同一份梯子订阅链接可以在不同客户端之间混用吗？
    a: 取决于订阅配置格式与客户端所用的底层引擎。Clash Verge Rev、Stash 与 FlClash 原生读取 Clash / Mihomo YAML 规则订阅；v2rayN 与 v2rayNG 原生读取 Base64 节点订阅；Shadowrocket 与 Hiddify 则具备多格式自动识别能力。导入前建议在服务商面板复制与当前客户端匹配的专属订阅链接，避免因格式不兼容导致解析为空。
related:
  - title: 系统代理（System Proxy）与 TUN 虚拟网卡模式有什么区别？
    href: /network/system-proxy-vs-tun/
    reason: 理解浏览器流量接管与终端/全局应用接管的底层差异，按场景选择代理开关。
  - title: 订阅链接导入报错或无法更新节点列表的完整排查流程
    href: /network/subscription-update-troubleshooting/
    reason: 解决旧代理残留拦截、DNS 污染、系统时间偏差与订阅格式错配问题。
  - title: 好用梯子推荐与零基础新手选择标准
    href: /guide/easy-to-use/
    reason: 从订阅兼容性、一键导入体验与多设备规则维度降低初次配置成本。
  - title: 官方 AI 工具中心与跨境网络连接指南
    href: /ai/
    reason: 完成客户端部署后，针对 ChatGPT、Claude 与 Gemini 校准精准分流规则。
---

获取代理工具的第一条安全铁律是**只走官方开源仓库（GitHub Releases）与官方应用商店（Apple App Store / Google Play），拒绝任何第三方下载站与搜索引擎竞价广告包装的“中文网”**。同时，在实际安装前必须先分清**图形代理客户端（GUI Client）**与**底层代理内核（Core Engine）**的职责边界：日常在电脑或手机上导入订阅、切换节点、勾选系统代理，应当下载图形代理客户端；而底层代理内核则是驱动这些客户端运转的协议与路由引擎，仅在软路由、Linux 服务器或高级手动调优场景下才需要单独接触。

下方交互式查询器已完整收录经编辑组核验的 **8 款主流图形代理客户端**与 **2 款核心底层代理内核**，你可以按当前操作系统（Windows / macOS / iOS / Android / Linux / Apple TV）或软件层级一键过滤，直接跳转对应官方发布页或站内分步配置文档。

<ClientCompatibilityFinder />

## 图形代理客户端与底层代理内核的架构边界

不少初次接触规则代理的用户会把“协议”“内核”与“客户端外壳”混为一谈，进而出现“在 Windows 上下载了 `mihomo-windows-amd64.exe` 双击黑屏闪退”或“把纯 Clash YAML 订阅强行塞进仅支持 Base64 的轻量工具”等典型错误。从软件工程分层来看，现代跨境代理工具链由三层协同组成：

1. **传输与抗封锁协议层（Protocol）**：定义客户端与远端服务器之间的加密握手与数据封装规范，代表协议包括 `Trojan`、`VLESS (XTLS-Vision / Reality)`、`VMess`、`Shadowsocks (SS 2022)`、基于 QUIC/UDP 的 `Hysteria2` 与 `TUIC`，以及 `WireGuard`。软件是否支持某个节点，取决于其底层内核是否实现了该协议栈。
2. **底层代理内核层（Core Engine）**：真正监听本地混合端口（如 `7890` 或 `10808`）、创建虚拟网卡（TUN）、执行 Fake-IP / DoH 防污染 DNS 解析以及匹配数万条 `GEOSITE` / `RULE-SET` 分流规则的核心二进制程序。当前生态由三大引擎主导——侧重 YAML 规则分流生态的 **Mihomo（原 Clash.Meta）**、侧重结构化 JSON 配置与高性能多栈 TUN 的 **sing-box**，以及专注前沿 XTLS/Reality 协议实现的 **Xray-core**。
3. **图形代理客户端层（GUI Client）**：面向终端用户的可视化操作界面，负责订阅 URL 定时拉取、策略组延迟并发测试、操作系统代理注册表写入、开机自启服务守护以及配置文件覆写管理。例如 **Clash Verge Rev** 与 **FlClash** 封装了 Mihomo 内核；**Hiddify** 与 **NekoBox for Android** 封装了 sing-box 内核；**v2rayN** 则通过模块化设计同时支持 Xray-core、sing-box 与 Mihomo 切换；而 iOS 端的 **Shadowrocket** 与 **Stash** 则结合 Apple `Network Extension` 系统框架实现了独立闭源的低内存网络栈与图形界面。

| 架构对比维度 | 图形代理客户端（GUI Client） | 底层代理内核（Core Engine） |
| :--- | :--- | :--- |
| **典型代表软件** | Clash Verge Rev、Shadowrocket、Stash、v2rayN、v2rayNG、Hiddify、FlClash、NekoBox | Mihomo（原 Clash.Meta）、sing-box（命令行核心） |
| **交互方式** | 原生桌面窗口或移动端 App 界面，可视化点选节点与开关 | 命令行参数启动 + 本地 YAML/JSON 配置文件 + RESTful API |
| **订阅导入便利度** | 支持粘贴 URL、一键唤起协议（URL Scheme）或扫码自动更新 | 需手动下载配置文件落盘，或依赖外部脚本定时拉取重载 |
| **系统网络接管** | 图形化一键启停系统代理（System Proxy）或授权虚拟网卡（TUN） | 需手动编写 `tun` 入站配置段并自行处理操作系统管理员提权 |
| **适用人群与终端** | 99% 的 Windows / macOS / iOS / Android / Apple TV 日常终端用户 | OpenWrt 软路由、Linux 无头服务器、NAS 容器部署与客户端开发者 |

## 全平台官方客户端与内核选型决策总表

不同操作系统的权限模型、后台内存限制与硬件架构差异显著。下表严格对齐本站核验台账中的支持平台、开源许可/商业授权、核心驱动引擎与首选订阅格式，方便多设备用户一次性配齐跨端工具组合：

| 软件名称 | 类型定位 | 支持操作系统 | 授权方式 | 核心驱动引擎 | 主流协议覆盖 | 首选适用人群与站内教程 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| ![Clash Verge Rev](/assets/clients/clash-verge-rev.png) **Clash Verge Rev** | 图形代理客户端 | Windows / macOS / Linux | GPL-3.0 开源免费 | 内置 Mihomo 内核 | Trojan / VLESS / VMess / SS / Hysteria2 / TUIC / WireGuard | 桌面端主力首选，Tauri 2 架构轻量省内存 -> [安装教程](/clients/clash-verge-rev/) |
| ![Shadowrocket](/assets/clients/shadowrocket.jpg) **Shadowrocket** | 图形代理客户端 | iOS / macOS / Apple TV | App Store 买断 ($2.99) | 自研多协议网络栈 | SS / VMess / VLESS / Trojan / Hysteria2 / TUIC / WireGuard | iPhone / iPad 高普及率全能工具，多订阅格式通吃 -> [配置指南](/clients/shadowrocket/) |
| ![Stash](/assets/clients/stash.jpg) **Stash** | 图形代理客户端 | iOS / macOS / Apple TV | App Store 商业买断 | 原生 Clash YAML 引擎 | Trojan / VMess / VLESS / SS / Hysteria2 / TUIC / Snell | Apple 全家桶深度用户，原生兼容 Clash 规则与 iCloud 同步 -> [同步教程](/clients/stash/) |
| ![v2rayN](/assets/clients/v2rayn.png) **v2rayN** | 图形代理客户端 | Windows / Linux / macOS | GPL-3.0 开源免费 | Xray-core / sing-box / Mihomo | VLESS (Vision/Reality) / VMess / Trojan / SS / Hysteria2 / Socks | 偏好细粒度单节点管理、前沿协议调试的桌面用户 -> [完整说明](/clients/v2rayn/) |
| ![FlClash](/assets/clients/flclash.webp) **FlClash** | 图形代理客户端 | Android / Windows / macOS / Linux | GPL-3.0 开源免费 | Mihomo 内核 | Trojan / VLESS / VMess / SS / Hysteria2 / TUIC | 安卓端替代停更 CFA 的现代 Clash 首选，支持 WebDAV -> [安卓选型](/clients/android-compatibility/) |
| ![v2rayNG](/assets/clients/v2rayng.png) **v2rayNG** | 图形代理客户端 | Android | GPL-3.0 开源免费 | Xray-core | VLESS / VMess / Trojan / SS / WireGuard / Hysteria2 | 追求极致纯净低耗电与精准分应用代理的安卓用户 -> [安卓选型](/clients/android-compatibility/) |
| ![Hiddify](/assets/clients/hiddify.jpg) **Hiddify** | 图形代理客户端 | Windows / macOS / Linux / Android / iOS | GPL-3.0 开源免费 | sing-box 核心引擎 | VLESS / VMess / Trojan / Hysteria2 / TUIC / SS / SSH / WireGuard | 零基础跨五端统一界面用户，大圆键一键导入连接 -> [安卓选型](/clients/android-compatibility/) |
| ![NekoBox](/assets/clients/nekobox.png) **NekoBox for Android** | 图形代理客户端 | Android | GPL-3.0 开源免费 | sing-box 核心引擎 | SS / VMess / VLESS / Trojan / Hysteria2 / TUIC / WireGuard / Naïve | 需要链式代理（前置跳板转发静态 IP）的安卓极客 -> [安卓选型](/clients/android-compatibility/) |
| ![Mihomo](/assets/clients/mihomo.png) **Mihomo** | 底层代理内核 | Windows / macOS / Linux / Android | GPL-3.0 开源免费 | Go 规则代理核心引擎 | Trojan / VLESS (Vision/Reality) / VMess / SS / Hysteria2 / TUIC / WireGuard / SSH | 软路由、Linux 容器及 Clash 生态底层引擎文档参考 -> [关联教程](/clients/clash-verge-rev/) |
| ![sing-box](/assets/clients/sing-box.png) **sing-box** | 底层代理内核 | Windows / macOS / Linux / iOS / Android / Apple TV | GPL-3.0 开源免费 | 通用模块化代理平台核心 | SS / VMess / VLESS / Trojan / Hysteria2 / TUIC / ShadowTLS / Naïve / WireGuard | 结构化 JSON 路由编排与高性能 TUN 协议栈进阶用户 -> [TUN 原理](/network/system-proxy-vs-tun/) |

### 按设备生态的快速拍板建议

- **Windows 10 / 11 与 macOS 办公主力机**：日常导入机场提供的通用 Clash 订阅、追求可视化策略组测速与低内存常驻，直接选用 **[Clash Verge Rev](/clients/clash-verge-rev/)**；若手上持有单条自建 `VLESS-Reality` 节点链接或需要交替测试 `Xray-core` 与 `sing-box` 性能，选用 **[v2rayN](/clients/v2rayn/)**。
- **iPhone / iPad / Apple TV 移动与客厅生态**：追求低单价一步买断且兼容几乎所有订阅链接格式，选 **[Shadowrocket](/clients/shadowrocket/)**（美区 $2.99）；若你已在桌面端深度编写 Clash `Rule-Set` 规则集与自定义覆写，希望通过 iCloud 在 iPhone、iPad、Mac 与 Apple TV 上无缝同步同一套 YAML 分流逻辑，选 **[Stash](/clients/stash/)**；若需要完全免费开源的跨端方案，可在外区 App Store 获取官方 **Hiddify** 或 **sing-box VT**。
- **Android 手机与平板设备**：使用主流 Clash 订阅优先安装 **[FlClash](/clients/android-compatibility/)**；使用 V2Ray/Xray 通用 Base64 订阅或老旧机型追求极简省电优先安装 **[v2rayNG](/clients/android-compatibility/)**；不想研究任何配置参数的新手选 **[Hiddify](/clients/android-compatibility/)**；需要配置前置代理链连接落地住宅 IP 则选 **[NekoBox for Android](/clients/android-compatibility/)**。

## 官方正版仓库验真与防“李鬼”篡改指南

由于已停更的历史知名软件（如原版 Clash for Windows、Clash for Android、旧版 Clash Verge）在 GitHub 归档后留下了巨大的品牌搜索惯性，大量黑灰产团队批量注册了高仿域名并在搜索引擎投放广告。一旦安装被植入恶意代码的篡改版客户端，轻则遭遇后台静默挖矿与订阅流量盗刷，重则引发加密货币钱包剪贴板替换与浏览器 Cookie 失窃。下载任何代理软件前，请严格执行以下四步验真核查：

### 1. 核对唯一官方 GitHub 组织名与仓库路径

开源软件的正版身份由 GitHub URL 中的 **`组织名/仓库名`（Owner/Repository）**唯一锁定，而非网页标题或图标：

- **Clash Verge Rev** 唯一官方仓库为 `https://github.com/clash-verge-rev/clash-verge-rev`（官方网站 `https://www.clashverge.dev/`），注意组织名带有 `-rev` 后缀，已停更的原仓库不再发布安全补丁。
- **v2rayN 与 v2rayNG** 均归属开发者组织 `2dust` 名下，唯一仓库分别为 `https://github.com/2dust/v2rayN` 与 `https://github.com/2dust/v2rayNG`。
- **FlClash** 唯一官方仓库为 `https://github.com/chen08209/FlClash`；**Hiddify** 唯一客户端仓库为 `https://github.com/hiddify/hiddify-app`（官网 `https://hiddify.com/`）；**NekoBox for Android** 唯一仓库为 `https://github.com/MatsuriDayo/NekoBoxForAndroid`。
- **Mihomo 内核**归属 `MetaCubeX` 组织（`https://github.com/MetaCubeX/mihomo`，官方文档 `https://wiki.metacubex.one/`）；**sing-box 内核**归属 `SagerNet` 组织（`https://github.com/SagerNet/sing-box`，官方文档 `https://sing-box.sagernet.org/`）。

### 2. 识别跨平台“不存在版本”骗局

黑产最常见的钓鱼话术是伪造官方从未开发过的平台版本。请牢记两条硬性事实：

- **不存在任何官方“Shadowrocket 安卓版”或“小火箭 Windows 电脑独立安装包”**：Shadowrocket 仅由开发者 `Shadow Launch Technology Limited` 在 Apple App Store 官方发行（App ID `id932747118`），仅支持 iOS、iPadOS、Apple Silicon macOS（通过 App Store 安装 iOS/iPadOS 应用）与 tvOS。所有提供 `.apk` 或 `.exe` 下载的“小火箭官网”100% 为恶意仿冒软件。
- **不存在所谓“Clash for Windows 2026/2027 最新汉化破解版官网”**：原版 CFW 与 CFA 早已正式归档停更，切勿为了寻找旧版界面而从网盘或第三方软件园下载来路不明的整合包，桌面端请平滑迁移至开源透明的 [Clash Verge Rev](/clients/clash-verge-rev/)。

### 3. 校验 GitHub Releases 资产哈希值（SHA256）

在官方 GitHub Releases 页面下载安装包（Assets）时，正规构建流水线（GitHub Actions）通常会在发布说明或同级附件中附带 `checksums.txt` 或 `.sha256` 校验文件。在本地打开终端执行原生命令即可零成本比对文件完整性，确认下载途中未被中间人替换：

- **Windows PowerShell 校验命令**：`Get-FileHash -Algorithm SHA256 .\下载的安装包文件名.exe`
- **macOS / Linux 终端校验命令**：`shasum -a 256 ./下载的安装包文件名.dmg`

将终端输出的 64 位十六进制哈希字符串与 GitHub Releases 页面公布的 SHA256 值逐位比对，完全一致方可授予系统管理员或辅助网络权限。

### 4. Apple App Store 外区账号的操作红线

在 iPhone 或 iPad 上获取 Shadowrocket、Stash、Hiddify 或 sing-box VT 时，由于中国大陆区 App Store 未上架此类工具，用户需要使用美区、港区或日区等非国区 Apple ID。在此过程中，**严禁在手机系统「设置 -> 顶部个人头像（Apple 账户 / iCloud）」中登录任何买来的或网上公开分享的陌生 Apple ID**——一旦对方开启“查找我的 iPhone”并将设备标记为丢失，你的手机将被远程锁死沦为勒索目标。安全做法是自行注册专属外区 Apple ID，或仅在桌面「App Store 商店应用」内部退出并切换账号下载，绝不触碰系统级 iCloud 绑定。

## 客户端部署后的标准连通性自检流程

无论你在哪个操作系统上完成客户端安装，建议按同一套四步工程闭环验证配置是否真正生效，避免带着半通不通的路由直接投入业务使用：

1. **导入订阅并校验规则集拉取**：优先在网络未开启失效旧代理的状态下导入订阅 URL，确认节点列表与策略组（如“自动选择”“AI 专线”“流媒体”）完整加载。若拉取失败，按[订阅更新失败原因与排查](/network/subscription-update-troubleshooting/)逐项定位。
2. **先开系统代理验证浏览器基础分流**：初次测试先开启「系统代理（System Proxy）」并将出站模式保持为「规则（Rule / 配置）」，分别访问国内直连站点与海外基础搜索页，确认国内网页不绕路、海外网页低延迟打开。
3. **按需启用 TUN 虚拟网卡接管非浏览器流量**：若你需要使用桌面版 ChatGPT/Claude 客户端、在终端调用 `generativelanguage.googleapis.com` API 或运行不遵循系统代理环境变量的本地程序，再授权开启服务模式与 TUN 开关（详见[系统代理与 TUN 模式区别](/network/system-proxy-vs-tun/)）。
4. **核查 AI 与敏感服务专项分流**：前往[官方 AI 工具中心](/ai/)核对 `chatgpt.com`、`claude.ai`、`gemini.google.com` 是否锁定在支持地区节点，同时确认 `deepseek.com` 处于 `DIRECT` 直连状态，彻底消除错配引发的 403 拦截与响应拖慢。
