---
layout: TutorialLayout
clientSlug: clash-verge-rev
breadcrumbTitle: Clash Verge Rev 教程
title: Clash Verge Rev 官方下载、安装与使用教程｜Mihomo 内核配置与 TUN 排障
h1: Clash Verge Rev 官方安装、订阅导入与 TUN 服务模式完整指南
description: 详解 Clash Verge Rev 在 Windows、macOS（Apple Silicon / Intel）与 Linux 下的安装包选型、Mihomo 内核验真、订阅导入覆写、Service Mode 服务模式开启 TUN 虚拟网卡步骤及系统代理端口冲突排查。
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
howToName: 如何下载安装 Clash Verge Rev 并配置订阅与 TUN 模式
howToSteps:
  - name: 从 GitHub 官方仓库按系统架构下载正版安装包
    text: 访问 github.com/clash-verge-rev/clash-verge-rev/releases，Windows 电脑下载 x64-setup.exe，macOS M 系列芯片下载 aarch64.dmg，Intel 芯片下载 x64.dmg，完成本地安装与首次系统安全放行。
  - name: 校验内置 Mihomo 内核状态与入站混合端口
    text: 打开软件进入左侧「设置」，确认当前内核为 Mihomo 且正常启动，检查混合代理端口（如 7897）未被其他残留代理程序占用。
  - name: 导入 Clash / Mihomo 通用订阅链接并选中激活
    text: 在服务商后台复制 Clash 或 Mihomo 订阅 URL，进入 Clash Verge Rev 左侧「订阅」页面粘贴地址点击「导入」，随后单击生成的订阅卡片使其处于高亮激活状态。
  - name: 选择规则模式并开启系统代理验证浏览器连通
    text: 进入左侧「代理」标签确认顶部出站模式为「规则（Rule）」，按需选定低延迟节点，回到「设置」打开「系统代理」开关测试网页访问。
  - name: 安装授权 Service Mode 服务模式以启用 TUN 虚拟网卡
    text: 当需要接管命令行终端或桌面独立 App 流量时，在「设置 -> TUN 模式」旁点击盾牌图标安装并授权系统服务（Service Mode），待盾牌变为激活态后开启「虚拟网卡模式（TUN）」。
faqs:
  - q: macOS 打开 Clash Verge Rev 提示“已损坏，无法打开，你应该将它移到废纸篓”是怎么回事？
    a: 这是 macOS Gatekeeper 对未通过 Apple 付费公证的开源应用施加的隔离属性（Quarantine），并非安装包真的损坏。先确认安装包确实下载自官方 GitHub Releases，随后打开「系统设置 -> 隐私与安全性」点击“仍要打开”，或在终端执行 sudo xattr -rd com.apple.quarantine "/Applications/Clash Verge.app" 即可正常启动。
  - q: 开启系统代理后海外网站可以访问，但关闭 Clash Verge Rev 后国内网页全部提示“无法连接到代理服务器”怎么办？
    a: 这是软件异常退出或强制关机导致操作系统代理注册表未及时复位。重新打开 Clash Verge Rev 再正常关闭一次「系统代理」开关即可自动清理；也可以在 Windows「设置 -> 网络和 Internet -> 代理」或 macOS「网络 -> 代理」中手动关掉“使用代理服务器”。
  - q: Clash Verge Rev 里的「系统代理」和「虚拟网卡（TUN）」需要同时打开吗？
    a: 日常仅使用 Chrome / Edge 浏览网页时，单独开启「系统代理」开销最小、兼容性最稳；需要让 PowerShell/Terminal 命令行、IDE 插件、桌面版 AI 客户端或游戏走代理时开启「TUN 模式」。两者同时开启通常也能协同工作（浏览器直接走本地 HTTP/SOCKS 端口减少一次虚拟网卡封包，其余进程由 TUN 兜底），但在排查端口或 DNS 异常时建议每次只保留一种模式以便隔离变量。
related:
  - title: 系统代理（System Proxy）与 TUN 模式底层原理对比
    href: /network/system-proxy-vs-tun/
    reason: 搞懂环境变量、操作系统注册表代理与三层虚拟网卡各自接管哪些应用。
  - title: 订阅链接导入失败或无法拉取节点的排查手册
    href: /network/subscription-update-troubleshooting/
    reason: 针对导入时报 Network Error、YAML 解析错误或 User-Agent 拦截提供逐项解法。
  - title: ChatGPT 网页与桌面客户端连接异常排查
    href: /ai/chatgpt-connection-troubleshooting/
    reason: 利用 Clash Verge Rev 的连接面板与规则检查器精准修复 403 与断流问题。
  - title: 官方代理客户端与内核中心总览
    href: /clients/
    reason: 查看 iOS、Android 等移动终端配套正版客户端以组建跨设备方案。
---

在原版 Clash for Windows 与早期 Clash Verge 相继归档停更后，**Clash Verge Rev** 凭借轻量化的 **Tauri 2（Rust 后端 + 系统原生 WebView）** 架构与原生内置的 **Mihomo（原 Clash.Meta）** 内核，已成为 Windows、macOS 与 Linux 桌面端维护最活跃、资源占用最低的开源规则代理客户端。与动辄常驻数百 MB 内存的传统 Electron 套壳软件相比，Clash Verge Rev 冷启动迅速，全面支持 `VLESS (XTLS-Vision / Reality)`、`Hysteria2`、`TUIC`、`Trojan` 等现代协议，并提供图形化的服务模式（Service Mode）虚拟网卡管理与非侵入式订阅覆写能力。

本文将按照桌面网络工程的最佳实践，从跨平台安装包架构选型、内置 Mihomo 内核核验、通用订阅导入与 Merge 覆写，到无感开启 TUN 模式与端口冲突排障，给出完整可复现的操作闭环。

## 一、官方安装包架构选型表（Windows / macOS / Linux）

访问官方唯一 GitHub 发布页 `https://github.com/clash-verge-rev/clash-verge-rev/releases` 时，展开最新版本下方的 `Assets` 列表往往能看到十余个不同后缀的构建产物。选错 CPU 指令集架构会导致程序无法启动或在 macOS 上触发 Rosetta 转译损耗。请严格对照自身操作系统与处理器型号选择：

| 操作系统与硬件平台 | 推荐下载的文件命名特征 | 安装包机制说明 | 首次安装系统权限注意事项 |
| :--- | :--- | :--- | :--- |
| **Windows 10 / 11（64 位主流电脑）** | `Clash.Verge_*_x64-setup.exe` | **首选 NSIS 标准安装版**，自动检测并补齐 WebView2 运行时，支持平滑覆盖升级 | 若 SmartScreen 弹出蓝色提示“Windows 已保护你的电脑”，核对发布源无误后点「更多信息 -> 仍要运行」 |
| **Windows 10 / 11（ARM64 笔记本）** | `Clash.Verge_*_arm64-setup.exe` | 专为骁龙 X Elite / Surface ARM 架构编译的原生 64 位安装包 | 切勿误装 `x64` 版本，否则驱动级 TUN 虚拟网卡无法在 ARM 内核正常挂载 |
| **Windows 便携免安装需求** | `Clash.Verge_*_x64_portable.zip` | 绿色便携压缩包，配置与数据保存在程序同级 `.config` 目录 | 适合临时测试，但使用 Service Mode 系统服务与开机自启时不如 `setup.exe` 稳定 |
| **macOS（Apple Silicon M1–M4 芯片）** | `Clash.Verge_*_aarch64.dmg` | **Apple 自研芯片原生构建版**，能效比高、不依赖 Rosetta 2 转译 | 拖入 `Applications` 后若提示“无法验证开发者”或“已损坏”，需在隐私与安全性中移除隔离标记 |
| **macOS（旧款 Intel 处理器 Mac）** | `Clash.Verge_*_x64.dmg` | 面向 x86_64 架构 Intel Mac 的独立安装包 | 在关于本机中确认处理器含“Intel Core”字样时选用此包 |
| **Ubuntu / Debian 系 Linux 桌面** | `Clash.Verge_*_amd64.deb` | Debian 标准软件包，可通过 `sudo apt install ./文件名.deb` 自动解析依赖 | 需系统具备 `webkit2gtk` 图形运行库；Wayland 会话下注意托盘图标扩展支持 |
| **Arch / Fedora / 通用 Linux 发行版** | `*.rpm` 或 `*.AppImage`（及 AUR 源） | RPM 适用于 Fedora/RHEL；AppImage 赋予可执行权限后可直接单文件运行 | Linux 下开启 TUN 模式需为内置 `verge-mihomo` 二进制赋予 `cap_net_admin` 权限或安装服务 |

> **关键验真提醒**：Clash Verge Rev 官方网站为 `https://www.clashverge.dev/`，代码与构建产物 100% 托管于 `clash-verge-rev` GitHub 组织。任何要求关注公众号获取解压密码、捆绑第三方加速器的下载页面均非官方渠道。

### macOS 首次启动隔离属性（Quarantine）标准解除方法

由于开源社区项目未向 Apple 缴纳商业开发者企业签名年费，macOS 下载 `.dmg` 并拖入「应用程序」文件夹后，首次双击常弹出安全拦截。请按以下任一官方推荐路径放行：

1. **图形界面放行**：尝试打开一次触发弹窗后点击“完成/取消”，打开系统「设置 -> 隐私与安全性」，向下滚动至安全性区域，找到“已阻止使用 Clash Verge”字样，点击右侧「仍要打开」并验证开机密码。
2. **终端一行命令解除隔离标签**：若弹出“Clash Verge 已损坏，无法打开”，打开 macOS 自带「终端（Terminal）」，执行以下命令清除扩展隔离属性后即可直接启动：
   ```bash
   sudo xattr -rd com.apple.quarantine "/Applications/Clash Verge.app"
   ```

## 二、校验内置 Mihomo 内核与本地端口基线

成功打开 Clash Verge Rev 主界面后，不要急于导入复杂规则，先花 30 秒在左侧菜单**「设置（Settings）」**中核对三项基础运行参数，这能提前规避 80% 的本地环境冲突：

1. **确认代理内核为 `Mihomo`**：在「Clash 内核」一栏点击右侧齿轮图标，确认当前运行的是稳定版 `Verge Mihomo`（而非 Alpha 测试分支，除非你需要验证尚未合入正式版的实验协议特性）。Mihomo 原生支持 `GEOSITE`、`RULE-SET`、Fake-IP DNS 以及 `VLESS Reality` / `Hysteria2` / `TUIC v5`，无需额外拼凑第三方插件。
2. **核查本地混合监听端口（Mixed Port）**：Clash Verge Rev 默认采用统一的混合端口（现代版本通常默认为 `7897`，部分旧配置或订阅文件可能写有 `7890`），同一个端口可同时接收 HTTP、HTTPS 与 SOCKS5 代理请求。确保「随机端口」处于关闭状态，固定端口号便于后续在浏览器扩展（如 ZeroOmega）或终端 `HTTPS_PROXY` 环境变量中精确引用。
3. **关闭局域网共享（除非确有旁路由/主机代理需求）**：在公共办公 Wi-Fi 或校园网环境下，保持「允许局域网连接（Allow LAN）」为关闭状态，或同时设置强认证口令，防止同一子网内的其他设备扫描并盗用你的本地代理端口消耗套餐流量。

## 三、通用订阅导入、更新策略与非破坏性覆写（Merge）

Clash Verge Rev 原生解析 YAML 格式的 Clash / Mihomo 配置文件。无论服务商面板提供的是“一键导入 Clash”按钮还是通用订阅 URL，建议优先采用**手动粘贴 URL 导入**的方式，以便明确掌握更新周期与 User-Agent 行为。

### 标准订阅导入四步法

1. 登录你的服务商用户后台，在订阅信息区找到标注为 **Clash** 或 **Mihomo（Clash Meta）** 的专属订阅地址并复制（若后台仅有一条“通用订阅链接”，Clash Verge Rev 在发送请求时会携带包含 `clash-verge` / `mihomo` 标识的 `User-Agent` 请求头，主流面板会自动下发匹配的 YAML 配置）。
2. 切换到 Clash Verge Rev 左侧的**「订阅（Profiles）」**标签页，在顶部的订阅链接输入框中粘贴刚刚复制的 `https://...` URL，点击右侧**「导入（Import）」**按钮。
3. 导入成功后，下方列表会生成一张显示剩余流量、到期时间与上次更新时间的订阅卡片。**务必单击该卡片使其边框高亮激活**（新手最容易犯的失误是只点了导入，却没有单击切换选中新卡片，导致当前生效的仍是空白默认配置）。
4. 右键点击该订阅卡片选择「编辑信息」，可将「自动更新间隔」设为 `720` 至 `1440` 分钟（即 12–24 小时自动同步一次节点变更），无需高频每小时拉取。若导入瞬间报错 `Request failed` 或 `YAML parse error`，请先确认系统代理已关闭，并对照[订阅更新失败原因与排查](/network/subscription-update-troubleshooting/)处理。

### 使用全局覆写（Merge）安全追加自定义分流规则

如果你需要为 `claude.ai` 锁定单一固定节点、强制将国产大模型 `deepseek.com` 设为 `DIRECT` 直连，或者解决 `copilot.microsoft.com` 重定向回国内版必应的问题，**切勿直接右键修改订阅原文件**——因为一旦触发订阅更新，远端下发的新 YAML 会瞬间覆盖掉你手动写进去的所有改动！

正确的工程做法是使用 Clash Verge Rev 左侧「订阅」顶部的**「全局扩展覆写（Merge）」**功能。新建一个 Merge 覆写配置并右键激活，写入 `prepend-rules` 即可在每次更新订阅后自动将你的高优规则置顶注入：

```yaml
# Clash Verge Rev 全局前置规则覆写示例（每次更新订阅自动保留生效）
prepend-rules:
  - DOMAIN-SUFFIX,deepseek.com,DIRECT
  - DOMAIN-SUFFIX,copilot.microsoft.com,Proxy
  - DOMAIN-SUFFIX,sydney.bing.com,Proxy
  - DOMAIN-SUFFIX,edgeservices.bing.com,Proxy
```
*(注：请将上述示例中的 `Proxy` 替换为你订阅卡片中实际存在的主策略组名称，如 `节点选择` 或 `AI 专线`。)*

## 四、出站模式选择与 Service Mode 开启 TUN 虚拟网卡

切换到左侧**「代理（Proxies）」**页面，顶部排列着 `规则（Rule）`、`全局（Global）` 与 `直连（Direct）` 三种出站模式：

- **规则（Rule）——95% 日常场景唯一推荐**：由 Mihomo 内核按照域名与 IP 地理位置自动分流，国内银行、政务、B 站、微信与 DeepSeek 走本地宽带直连（不耗梯子流量、不降速），海外站点与 AI 服务走选定节点。
- **全局（Global）**：无视分流表将所有接管流量全部强行送入单一选定节点。仅在排查“某个冷门海外域名被漏出规则列表”时临时开启几分钟做对照实验，测完即切回「规则」，否则会导致国内网站奇慢且流量飞速耗尽。
- **直连（Direct）**：所有通过客户端的流量均直接从本地物理网卡发出，等同于暂停代理分流但不断开进程。

### 如何正确安装 Service Mode 并开启 TUN 模式？

在「设置」中打开**「系统代理（System Proxy）」**后，Chrome、Edge、Safari 等主流浏览器会立刻读取系统代理注册表并通过本地 `7897` 端口联网。但对于 **PowerShell / Terminal 命令行、Python / Node.js 本地脚本、部分 IDE 远程插件、桌面版独立 App 以及 UDP 游戏/语音流量**，它们天生无视系统代理设置。此时就需要开启 **TUN（虚拟网卡模式）** 在操作系统网络层（L3）创建一张虚拟网卡统一接管流量。

许多用户直接点击「虚拟网卡模式（TUN）」开关后发现按钮弹回或网络断流，根本原因是**普通桌面用户态进程没有权限在系统内核创建虚拟网卡并改写全局路由表**。标准启用步骤如下：

1. 进入 Clash Verge Rev 左侧**「设置 -> 系统设置」**区域，找到「TUN 模式」右侧或「服务模式」一栏的**盾牌/扳手图标**。
2. 点击**「安装服务（Install Service）」**。此时 Windows 会弹出 UAC 管理员权限确认框，macOS / Linux 会弹出系统管理员密码授权框，输入本机密码予以批准。
3. 等待后台守护进程 `clash-verge-service` 安装并自动启动（图标变为绿色或已安装激活状态），必要时重启一次 Clash Verge Rev 客户端。
4. 再次打开**「虚拟网卡模式（TUN）」**开关。此时打开系统网卡列表（Windows 执行 `ipconfig` 或 macOS 执行 `ifconfig`），可以看到新增了一张名为 `Meta` 或 `utun*` 的虚拟网络适配器。
5. 若你的电脑同时安装了企业内网 VPN（如 EasyConnect、零信任客户端）或 Docker / WSL2 虚拟网桥，可在「TUN 模式」详细设置中将协议栈（Stack）保持为兼容性最均衡的 **`Mixed`**（TCP 走高性能 `System` 栈，UDP 走 `gVisor` 栈），并确认开启 **`Strict Route`（严格路由）** 与 **`DNS Hijack`（`any:53`）**，防止 DNS 请求绕过虚拟网卡造成海外域名污染。关于两种代理模式的深度取舍，请参阅[系统代理与 TUN 模式区别](/network/system-proxy-vs-tun/)。

## 五、高频故障与端口冲突排查速查表

当客户端界面显示已连接，但网页打不开、延迟测试全红 `Timeout` 或某个软件报代理错误时，切忌盲目重装系统或反复点击刷新，可利用 Clash Verge Rev 左侧的**「连接（Connections）」**与**「日志（Logs）」**面板按表索骥：

| 故障现象描述 | 核心网络层诱因 | 精准验证与修复步骤 |
| :--- | :--- | :--- |
| **全部节点延迟测试均显示 `Timeout` 或 `-1 ms`** | 1. 电脑本地系统时间误差超过 90 秒导致 TLS/VMess 握手被拒；<br>2. 当前订阅已到期或流量耗尽；<br>3. 上游 ISP 阻断了旧入口域名。 | 1. 在系统日期与时间设置中点击「立即同步」校准 NTP 时间；<br>2. 关闭系统代理与 TUN 后更新一次订阅拉取最新入口；<br>3. 切换手机热点排除家庭路由器 DNS 缓存污染。 |
| **开启系统代理后浏览器打不开任何网页（含百度/国内网）** | 1. 混合端口（如 `7897`）与残留的其他代理软件（旧 CFW、v2rayN、游戏加速器）冲突；<br>2. 内核因自定义覆写语法错误未能启动。 | 1. 查看左侧「日志」是否有 `bind: address already in use` 报错，若有则退出冲突软件或将混合端口改为 `7899`；<br>2. 暂时禁用自定义 Merge/Script 覆写脚本重试。 |
| **海外普通网页秒开，但某个特定网站或桌面 App 提示无网络/地区受限** | 1. 该域名未收录进当前订阅的代理规则集，被兜底判为 `DIRECT` 或走了错误地区；<br>2. 桌面独立 App 不走系统代理。 | 1. 打开左侧「连接」面板，在顶部搜索框输入目标域名，观察其实际命中的规则链与最终出口节点；<br>2. 若完全搜不到该应用的连接记录，说明它绕过了系统代理，开启 **TUN 模式**即可捕获。 |
| **Windows 10/11 开启代理后，微软应用商店、邮件或 UWP 应用提示无互联网连接** | Windows UWP 沙盒容器默认启用 Loopback（本地回环 `127.0.0.1`）网络隔离，禁止访问本机代理端口。 | 在 Clash Verge Rev「设置 -> 系统设置」中打开内置的**「UWP 工具」**，勾选受阻的微软商店或系统组件点击「保存解除回环限制」，或改用 TUN 虚拟网卡模式。 |
| **开启 TUN 模式后本地局域网打印机、NAS 共享目录或公司内网 IP 无法访问** | 私有局域网网段被虚拟网卡路由表一并劫管，或 Fake-IP 接管了内网短主机名解析。 | 在 TUN 设置中确认 `inet4-route-exclude-address` 已排除局域网私有 CIDR（如 `192.168.0.0/16`、`10.0.0.0/8`），并在 DNS `fake-ip-filter` 中加入内网本地域名后缀（如 `+.lan`、`+.local`）。 |
