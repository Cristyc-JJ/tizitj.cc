---
layout: TutorialLayout
clientSlug: v2rayn
seoTitle: v2rayN 客户端完整使用说明｜Xray / sing-box 双内核切换与 TUN 配置教程
title: v2rayN 客户端完整使用说明｜Xray / sing-box 双内核切换与 TUN 配置教程
h1: v2rayN 官方下载、Xray / sing-box 双内核切换与 Windows 完整使用说明
breadcrumbTitle: v2rayN 完整说明
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
description: 面向 Windows、Linux 与 macOS 的 v2rayN 7.x 官方开源客户端指南：详解 SelfContained 安装包选择、不通过代理更新订阅、Xray-core 与 sing-box 内核映射关系及管理员权限开启 TUN 模式排障。
howToName: "如何在 Windows 电脑上部署官方 v2rayN 并导入订阅连接"
howToSteps:
  - name: "从 GitHub 官方仓库下载 SelfContained 完整包"
    text: "访问 github.com/2dust/v2rayN/releases，Windows 64 位系统下载 v2rayN-windows-64-SelfContained.zip 并完整解压至纯英文/无特殊字符路径。"
  - name: "添加订阅分组地址并选择不通过代理更新"
    text: "打开顶部菜单「订阅分组 -> 订阅分组设置 -> 添加」，粘贴服务商通用或 V2Ray/Trojan 订阅 URL 保存，点击「更新全部订阅（不通过代理）」。"
  - name: "批量真连接测速并设为活动节点"
    text: "全选拉取到的节点按下 Ctrl+R 执行真连接延迟测试，右键选中有效低延迟节点点击「设为活动服务器」（或按 Enter 键）。"
  - name: "开启系统代理或管理员 TUN 模式"
    text: "日常网页浏览在底部状态栏将系统代理设为「自动配置系统代理」；若需接管终端 CLI 或独立应用，右键以管理员身份重启 v2rayN 后打开底部「Tun 模式」开关。"
faqs:
  - q: "GitHub Releases 里 v2rayN 压缩包那么多，SelfContained 和普通 desktop 包有什么区别？"
    a: "带 SelfContained 字样的压缩包已经内置了运行所需的 .NET 8 运行时环境以及 Xray-core、sing-box 等核心二进制内核，解压后双击即可运行，无需折腾额外系统依赖；而不带该字样的精简包在全新 Windows 系统上可能提示缺少 .NET Desktop Runtime。"
  - q: "为什么打开 v2rayN 底部的 Tun 模式开关后提示权限不足或瞬间自动弹回关闭？"
    a: "在 Windows 系统中创建 Layer 3 虚拟网卡并修改全局系统路由表必须拥有 Administrator 管理员权限。退出软件（注意从右下角托盘图标彻底退出），右键 v2rayN.exe 选择「以管理员身份运行」（或在设置中勾选以管理员身份自启），再开启 Tun 模式即可正常创建 sing-box 虚拟网卡。"
related:
  - title: "系统代理（System Proxy）与虚拟网卡（TUN 模式）的区别"
    href: "/network/system-proxy-vs-tun/"
    reason: "厘清何时只需底部开启自动配置系统代理，何时才需要管理员开启 Tun 模式"
  - title: "Clash Verge Rev 官方下载安装与使用指南"
    href: "/clients/clash-verge-rev/"
    reason: "对比同在 Windows 平台极受欢迎的另一款 Tauri + Mihomo 图形客户端"
  - title: "梯子订阅更新失败的原因与 7 类报错排查方法"
    href: "/network/subscription-update-troubleshooting/"
    reason: "解决拉取订阅时常见的系统时间误差、403 拦截与代理自锁问题"
---

由 `2dust` 开源维护的 **v2rayN** 是 Windows 代理工具生态中生命力最持久的常青树。演进至现代 **7.x 跨平台架构（基于 Avalonia UI + .NET 8）** 后，它不仅原生覆盖了 Windows、Linux 与 macOS，更重要的是实现了 **底层多内核自由调度（同时集成 `Xray-core` 与 `sing-box` 等引擎）**——无论服务商提供的是经典的 VMess / Trojan / Shadowsocks，还是前沿的 `VLESS (XTLS-Vision / Reality)` 与 `Hysteria2`，v2rayN 都能精准调用对应内核接管。

## 一、官方 GitHub 选包对照表（远离搜索引擎竞价假站）

v2rayN **没有任何独立的商业中文宣传官网**，唯一权威源代码与安装包发布处仅为 `https://github.com/2dust/v2rayN/releases`。在搜索引擎输入“v2rayN 下载”排在前几位的所谓 `.com / .cn / .org` 独立站点往往捆绑了推广插件甚至篡改版程序。请严格对照下表在 GitHub Releases 资产列表中选包：

| 操作系统与芯片架构 | 推荐下载的官方 Release 文件名特征 | 是否已含运行时与代理内核 | 部署关键提醒 |
| :--- | :--- | :---: | :--- |
| **Windows 10 / 11 (主流 x64)** | `v2rayN-windows-64-SelfContained.zip` | 是（开箱即用） | **必须先完整解压到普通文件夹**（如 `D:\Tools\v2rayN`），切勿在压缩包预览窗口里直接双击 exe！ |
| **Windows on ARM (骁龙本)** | `v2rayN-windows-arm64-SelfContained.zip` | 是 | 原生 ARM64 编译，功耗远低于 x64 转译 |
| **Linux 桌面 (Ubuntu / Arch 等)** | `v2rayN-linux-64.zip` 或 `.deb` / `.AppImage` | 含核心文件 | 开启 TUN 需赋予内核 `cap_net_admin` 权限或 pkexec 提权 |
| **macOS (Apple Silicon / Intel)** | `v2rayN-macos-arm64.dmg` / `x64.dmg` | 是 | 首次运行若提示无法验证开发者，按官方指引执行 `xattr -cr` 放行 |

## 二、Xray-core 与 sing-box 双内核分工逻辑

不少新用户打开 v2rayN 的「设置 -> 内核类型设置」时会疑惑：为什么一个客户端里同时装了好几个内核？它们各自负责什么？

1. **`Xray-core`（默认节点连接主力）**：处理单节点协议握手的行业标杆，对 `VLESS`（含 XTLS-Vision 流控与 Reality 伪装）、`VMess`、`Trojan` 与 `Shadowsocks` 的稳定性与极限吞吐调优极为成熟。
2. **`sing-box`（TUN 虚拟网卡与新兴 UDP 协议主力）**：
   - 当你在 v2rayN 底部开启 **「Tun 模式」** 时，v2rayN 默认会启动 `sing-box` 作为前端虚拟网卡路由层，将系统全局非浏览器流量捕获并按分流规则移交给活动节点；
   - 当你选中的订阅节点协议类型为 **`Hysteria2`** 或 **`TUIC`**（例如 [光年梯](/reviews/guangnianti/) 的现代协议节点）时，v2rayN 也会自动调度原生支持该协议的 `sing-box` 内核执行转发。

这种“前端统一 UI 管理、后端按协议长处自动派发内核”的模块化设计，正是技术极客偏爱 v2rayN 的核心原因。

## 三、避免“订阅死循环”与“假延迟”的正确操作习惯

在日常使用 v2rayN 导入梯子订阅和测速时，有三个细节直接决定成功率：

### 1. 首次拉取务必点击「更新全部订阅（不通过代理）」

如果你当前还没有连上任何可用节点，或者上一个旧节点已经过期失效，而你直接点击了“更新全部订阅（通过代理）”，v2rayN 就会试图借道那个已经断掉的本地代理端口去请求订阅服务器——结果必然是 `100% 失败`。因此：
- **日常首次拉取或旧节点失效时**：一律点击 **「更新全部订阅（不通过代理）」**；
- **仅当服务商订阅域名本身在本地网络被阻断、且手头恰好有一个还能连通的备用节点时**：才使用「通过代理」更新。

### 2. 用 `Ctrl + R`（真连接延迟）替代单纯的 `Ctrl + P`（Ping）

列表右键菜单里有“Ping”和“真连接延迟”两个测速项：
- **ICMP Ping (`Ctrl + P`)**：测试的仅仅是你家电脑到服务商**国内中转入口机房**的物理回显时间（比如到深圳入口只有 18ms），哪怕跨境段其实已经断了，ICMP Ping 依然会显示绿油油的 `18ms`！
- **真连接延迟 (`Ctrl + R`)**：模拟一次完整的代理协议加密握手并穿过跨境专线访问海外 `gstatic.com/generate_204` 返回 HTTP 204 的端到端耗时。**只有 `Ctrl + R` 测出有效正数毫秒（如 `160ms–350ms`）的节点，才是真正能上网的活节点。**

### 3. 路由模式务必选「绕过大陆（Whitelist）」，勿长期挂「全局」

在底部状态栏的路由下拉框中，日常请保持 **「绕过大陆」**（即国内 IP 与 `.cn` / 国内常见域名直连，其余走代理）。如果误设为「全局（Global）」，不仅打开国内淘宝、B 站与 [DeepSeek](/ai/) 会变慢，还会把看国内视频的流量全部算进你的梯子套餐配额里。

## 四、常见连接异常速查表

| 故障症状 | 高概率成因 | 验证与解决步骤 |
| :--- | :--- | :--- |
| **`Ctrl + R` 全部节点瞬间显示 `-1 ms`** | ① Windows 系统时间不准；② 订阅已到期或流量耗尽；③ 本地防火墙拦截 `xray.exe` | 右键任务栏右下角时间 ->「调整日期和时间」-> 点击**「立即同步」**（误差超 90 秒会导致 TLS/VMess 握手全败）；随后登录服务商面板核对套餐剩余流量。 |
| **节点真连接有延迟数字，但浏览器打不开任何外网** | 底部状态栏系统代理仍处于 **「清除系统代理」** 状态，或浏览器装了冲突的代理扩展 | 将 v2rayN 底部状态栏切换为 **「自动配置系统代理」**（任务栏托盘图标由蓝色变为红色），并把浏览器扩展设为“使用系统代理”。 |
| **退出 v2rayN 后电脑反而连国内百度都打不开** | 强制关机或杀进程导致 Windows 系统代理注册表残留指向已关闭的 `127.0.0.1:10809` | 重新打开一次 v2rayN 再正常点击「清除系统代理」退出；或在 Windows「设置 -> 网络和 Internet -> 代理」中手动关掉“使用代理服务器”开关。 |
