---
layout: TutorialLayout
clientSlug: stash
seoTitle: Stash 客户端功能与使用指南｜Apple 生态原生 Clash 配置同步与覆写教程
title: Stash 客户端功能与使用指南｜Apple 生态原生 Clash 配置同步与覆写教程
h1: Stash 官方安装、iCloud 多端同步与原生 Clash 规则使用指南
breadcrumbTitle: Stash 使用指南
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
description: 面向 iOS、iPadOS、macOS 与 Apple TV 的 Stash 官方客户端教程：详解原生 Clash YAML 解析优势、iCloud 跨设备配置同步、覆写（Override）规则编写、按 Wi-Fi SSID 自动切换及 50MB 内存优化。
howToName: "如何在 iOS / Apple TV 上安装 Stash 并导入 Clash 订阅"
howToSteps:
  - name: "从非国区 App Store 官方获取 Stash"
    text: "使用个人自建外区 Apple ID 登录 App Store 商店应用（切勿登录系统 iCloud 设置），认准开发者 Stash Networks 购买下载。"
  - name: "从 URL 下载原生 Clash YAML 订阅"
    text: "在服务商面板复制 Clash / Mihomo 格式订阅链接，进入 Stash「配置文件」页点击「从 URL 下载」，粘贴链接并保存。"
  - name: "启用配置并授权本地 VPN 网络扩展"
    text: "选中刚下载的配置文件，返回首页点击顶部「启动」，在系统弹窗中确认添加 VPN 配置完成分流接管。"
  - name: "配置覆写或 iCloud 多端同步"
    text: "在设置中开启 iCloud 同步，即可将覆写规则（如 AI 专属固定节点组）无缝同步至同账号下的 iPad 与 Apple TV。"
faqs:
  - q: "iPhone 上已经有 Shadowrocket 了，什么时候才需要考虑 Stash？"
    a: "如果你平时只在手机上一键连梯子，Shadowrocket 已经足够高性价比；但如果你同时拥有 iPhone、iPad、Mac 与 Apple TV，且希望 100% 原生复用桌面端 Clash / Mihomo 的 YAML 规则集、覆写脚本（Override）并通过 iCloud 自动跨设备同步，Stash 的体验更贴合 Clash 生态老用户。"
  - q: "Stash 开启后用一段时间自动断开 VPN 图标，是什么原因？"
    a: "iOS 系统对后台 Network Extension（网络扩展进程）设有极其严苛的内存硬上限（早期机型 15MB，现代机型约 50MB）。如果订阅中引用了十几万条域名的巨型去广告 Rule-Set 或开启了过多 MitM HTTPS 解密脚本，内存瞬间越界就会被 iOS 内核强杀。精简外部大型去广告规则集即可彻底解决。"
related:
  - title: "官方代理客户端与内核中心（10 款官方正版溯源）"
    href: "/clients/"
    reason: "横向对比 Stash、Shadowrocket、Hiddify 与 sing-box VT 的系统支持"
  - title: "Shadowrocket 官方安装与订阅分流指南"
    href: "/clients/shadowrocket/"
    reason: "了解外区 Apple ID 在 App Store 安全登录而不锁机的操作铁律"
  - title: "Claude 访问问题、风控诱因与固定出口配置建议"
    href: "/ai/claude-access-account-guide/"
    reason: "利用 Stash 的覆写功能为 Claude 和 ChatGPT 单独锁定固定国家节点"
---

在 Apple 移动与客厅生态（iOS、iPadOS、tvOS 及 macOS）中，很多从桌面端 [Clash Verge Rev](/clients/clash-verge-rev/) 延伸过来的深度用户都有一个共同痛点：服务商提供的 Clash 订阅链接里原本写好了非常精细的 `proxy-groups`（策略组）和 `rule-providers`（外部规则集），但在部分通用多协议客户端里导入时会被扁平化拆成一排裸节点，丢失了原有的分流层次。**Stash** 正是为了在 Apple 全终端上**零转换、100% 原生运行 Clash / Mihomo YAML 语法**而诞生的规则代理客户端。

## 一、Stash 与同类 Apple 生态客户端的核心技术差异

为了避免重复购买功能重叠的付费软件，我们先从底层配置语法、多端授权模型与核心专长三个维度，把 Stash 与 iOS 平台另外两款官方工具做清晰对比：

| 对比维度 | Stash (Stash Networks) | Shadowrocket (小火箭) | sing-box VT / Hiddify (iOS) |
| :--- | :--- | :--- | :--- |
| **原生配置语法** | **原生 Clash / Mihomo YAML** | 自研 `.conf` 规则 + Base64/YAML 兼容转换 | sing-box JSON 结构化 Profile |
| **Apple TV (tvOS) 支持** | 原生支持，与 iOS 共享一次 App Store 购买并支持 iCloud 同步 | 支持 tvOS 端导入运行 | sing-box VT 支持 tvOS 图形配置 |
| **特色进阶能力** | **覆写（Override）无损叠加**、按 Wi-Fi SSID 自动切模式、流媒体状态磁贴 | 极低内存占用、协议覆盖极全、买断门槛最低 ($2.99) | 完全免费开源、内置高性能 TUN 栈 |
| **macOS 授权说明** | 提供独立官网版与 Mac 适配（注意区分 iOS 版与桌面版授权范围） | Apple Silicon Mac 可直接在 Mac App Store 免费安装已购 iOS 版 | 开源跨平台免费通用 |

如果你的家庭场景包含 **在客厅用 Apple TV 看海外 4K 流媒体**，或者你习惯自己写几行 Clash 覆写规则来定制 AI 分流，Stash 能够把你在 iPhone 上调好的配置通过 iCloud 直接推送到电视端，免去了拿着遥控器艰难输入长串订阅 URL 的痛苦。

## 二、官方正版获取与订阅导入标准四步流程

### 1. 官方渠道核验与外区 Apple ID 安全红线

Stash 的官方网站为 `https://stash.ws/`，iOS / tvOS 版本唯一官方分发渠道为非中国大陆区 **Apple App Store**（App ID：`1596063349`）。
- **安全铁律**：与购买 [Shadowrocket](/clients/shadowrocket/) 一样，若使用非本人长期持有的外区账号，**只允许打开桌面上的蓝色 `App Store` 图标点击右上角头像登录下载，严禁进入系统「设置 -> 顶部 Apple 账户（iCloud）」登录陌生账号**，彻底杜绝“查找我的 iPhone”被恶意远程锁机的隐患。

### 2. 直接拉取原生 Clash 订阅（无需第三方订阅转换）

1. 登录你选购的梯子服务商后台，优先点击 **「复制 Clash 订阅链接」**（而非普通 Base64 通用链接，以便完整保留策略组结构）。
   > **绝对不要使用来路不明的在线“第三方订阅转换网站”**：把你的私有订阅 URL 粘贴到陌生在线转换面板，等于将你的节点密码与流量配额拱手送给他人抓取。Stash 原生吃进 Clash YAML，完全不需要经过任何第三方中转服务器转换！
2. 打开 Stash 底部「配置 / 配置文件」标签页，选择 **「从 URL 下载」**，粘贴刚才复制的 HTTPS 订阅地址并设置自动更新间隔（建议 `24 小时` 或 `手动按需更新`）。
3. 下载解析完成后点击该配置使其右侧出现勾选标记，返回「首页」点击顶部主开关启动连接，首次运行按系统提示允许添加本地 VPN 配置即可。

## 三、进阶利器：用「覆写（Override）」永久保留你的 AI 专属分流规则

很多用户直接修改下载下来的 YAML 订阅文件，结果第二天订阅一自动更新，自己辛苦加的规则就被服务商远程文件覆盖清空了。在 Stash 中，正确的工程做法是使用 **「覆写（Override）」** 功能——它会在每次更新完远程订阅后，像打补丁一样把你的个人规则自动合并到最前面：

```yaml
# Stash 覆写示例：强制国产大模型直连，并将海外 AI 归入你指定的稳定美/日节点
name: "AI 与国内直连防绕路补丁"
desc: "每次更新订阅后自动前置注入，不被远程覆盖"

rules:
  # 1. 国产大模型与常用国内工作台强制直连，不扣梯子流量、不绕路海外
  - DOMAIN-SUFFIX,deepseek.com,DIRECT
  - DOMAIN-SUFFIX,kimi.moonshot.cn,DIRECT
  # 2. 防止 Microsoft Copilot 因默认 bing 直连规则跳回国内必应
  - DOMAIN-SUFFIX,copilot.microsoft.com,PROXY
  - DOMAIN-SUFFIX,sydney.bing.com,PROXY
  # 3. Google AI Studio API 终端域名确保走代理
  - DOMAIN-SUFFIX,generativelanguage.googleapis.com,PROXY
```

（注：上方示例中的 `PROXY` 需替换为你当前订阅内实际存在的主策略组名称，如 `节点选择` 或专门的 `AI 专线` 组。）

## 四、按 Wi-Fi SSID 自动切换与 iOS 50MB 内存防闪退调优

### 1. 回到公司或特定内网自动直连 / 挂起

如果你在公司办公室内网连接了特定 Wi-Fi（例如公司内网本身已有跨境专线，或者公司 OA 系统与代理冲突），可以在 Stash 的 **「SSID 策略 / 按网络切换」** 中将公司 Wi-Fi 名称设为 `直连模式` 或 `暂停代理`，离开办公室切回蜂窝 5G 时自动恢复规则分流模式，全程无需手动掏手机开关。

### 2. 高频故障排查对照表

| 故障现象 | 根因诊断 | 一步到位修复动作 |
| :--- | :--- | :--- |
| **锁屏或看高清视频十几分钟后 VPN 图标突然消失** | 外部巨型去广告 `rule-providers` 或过多 JavaScript 脚本撑爆 iOS 网络扩展 **50MB 内存硬上限** | 关闭非必要的全网去广告巨型规则集与 HTTPS MitM 解密，优先采用精简二进制/域名后缀分流规则 |
| **导入订阅提示 YAML 解析错误或不支持某节点类型** | 服务商下发了极新的 `VLESS / Hysteria2` 扩展参数，而本地 Stash 版本长期未更新 | 登录原购买所用的外区 App Store 将 Stash 更新至最新正式版；确认订阅链接末尾带有 `?flag=stash` 或 `?flag=meta` 标识 |
| **Apple TV 端同步不到手机刚改好的配置** | tvOS 与 iOS 未登录同一个 iCloud 账号，或 iCloud Drive 权限未给 Stash 放行 | 检查两台设备的 iCloud 云盘开关，在 Stash 设置页手动点击一次「立即同步至 iCloud」 |
