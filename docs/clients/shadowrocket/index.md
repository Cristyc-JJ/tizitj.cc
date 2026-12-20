---
layout: TutorialLayout
clientSlug: shadowrocket
breadcrumbTitle: Shadowrocket 教程
title: Shadowrocket（小火箭）官方下载、订阅导入与 iOS 分流配置指南
h1: Shadowrocket 官方 App Store 安全获取、订阅自动更新与 iOS 内存优化教程
description: 详解 iOS / iPadOS / Apple TV 正版 Shadowrocket（小火箭）在外区 App Store 的安全购买准则，剖析严禁在系统设置 iCloud 登录陌生共享账号的原因，提供 Subscribe 订阅导入、全局路由「配置」分流与 50MB 内存上限排障方案。
publishedAt: "2026-12-20"
updatedAt: "2026-12-20"
howToName: 如何在 iPhone / iPad 安全获取正版 Shadowrocket 并完成订阅分流配置
howToSteps:
  - name: 仅在 App Store 商店应用内使用非国区 Apple ID 获取正版应用
    text: 打开桌面蓝色「App Store」应用（切勿进入系统设置顶部的 iCloud 账户），登录个人自建的美区或港区 Apple ID，认准开发者 Shadow Launch Technology Limited（App ID id932747118，美区买断价 $2.99）下载安装。
  - name: 添加 Subscribe 类型订阅链接并首次授权系统 VPN 配置
    text: 复制服务商提供的通用或 Shadowrocket 订阅 URL，打开 Shadowrocket 点击右上角「+」，将「类型」切换为「Subscribe」，在「URL」栏粘贴订阅地址并填写备注后点击右上角「保存」。
  - name: 开启打开时与后台自动更新订阅开关
    text: 进入 Shadowrocket 底部「设置 -> 订阅」，开启「打开时更新」并按需设置自动后台更新，确保服务商更换入口域名或维护节点时手机端能够自动同步最新列表。
  - name: 将全局路由设为「配置（Config）」以启用国内外精准分流
    text: 回到首页点击「全局路由」，确认选中「配置（Config）」而非「代理」或「直连」，以保证微信、国内支付与国产 AI 走本地直连，仅海外站点与指定目标走代理节点。
  - name: 连通性测试连接并授权 iOS 系统添加 VPN 描述文件
    text: 点击首页「连通性测试」观察节点真实延迟数值（非超时），点选目标节点使其左侧出现橙色圆点，拨动顶部「未连接」开关并在 iOS 弹窗中点击「允许」并验证面容/密码即可生效。
faqs:
  - q: 网上搜到的“Shadowrocket 安卓 APK 安装包”或“小火箭 Windows 电脑版”是真的吗？
    a: 100% 是仿冒李鬼木马。Shadowrocket 官方开发者 Shadow Launch Technology Limited 从未发布过任何 Android 或 Windows 版本，正版仅在 Apple App Store 上架，仅支持 iOS、iPadOS、Apple Silicon Mac（运行 iPad 应用）以及 Apple TV（tvOS）。安卓手机请改用开源的 FlClash、v2rayNG 或 Hiddify，Windows 电脑请改用 Clash Verge Rev 或 v2rayN。
  - q: 为什么 Shadowrocket 顶部显示已连接且状态栏有 VPN 图标，但过一会儿会自动断开？
    a: 最常见的原因是加载了体积过于庞大的去广告模块或巨型规则集，触发了 iOS 系统对 Network Extension 后台进程严苛的 50MB 物理内存硬上限（OOM 强杀）。关闭 HTTPS 解密（MitM）、移除重型第三方去广告规则文件并改用精简版默认配置后，即可保持全天候后台稳定不断连。
  - q: 切换外区 Apple ID 下载完 Shadowrocket 后，切回自己原本的国区 Apple ID 会影响日常使用吗？
    a: 完全不影响日常启动、连接和更新节点订阅。只有当未来 Shadowrocket 发布软件版本升级需要在 App Store 更新应用本身时，系统才会提示输入当初购买该应用时的那个外区 Apple ID 密码；因此强烈建议自己注册并长期持有专属外区 ID。
related:
  - title: Stash 客户端功能解析：原生 Clash 语法与 iCloud 跨端同步
    href: /clients/stash/
    reason: 对比 iOS 生态另一款主流买断客户端，评估你更适合小火箭还是原生 Clash 架构。
  - title: 订阅更新失败与节点拉取报错的完整排查方法
    href: /network/subscription-update-troubleshooting/
    reason: 解决 iOS 蜂窝网络权限未勾选、旧代理死循环拦截或订阅 URL 失效问题。
  - title: ChatGPT 网页与 iOS 官方客户端连接异常排查指南
    href: /ai/chatgpt-connection-troubleshooting/
    reason: 排查 iPhone 上打开 ChatGPT App 报网络错误或香港节点触发拦截的分流细节。
  - title: 多设备并发用户选套餐前必须核实的连接数规则
    href: /compare/multi-device-rules/
    reason: 当 iPhone、iPad 与电脑同时挂载同一套订阅时，避免超出在线 IP 限制导致踢下线。
---

在 iOS、iPadOS 与 Apple TV（tvOS）生态中，**Shadowrocket**（俗称“小火箭”，开发者为 `Shadow Launch Technology Limited`）是兼容协议最广、内存控制最成熟、普及率最高的规则代理客户端。它采用自研多协议网络栈，以美区 **2.99 美元一次性商业买断**（无订阅年费、无应用内广告）的授权形态在非中国大陆区 Apple App Store 发行，原生支持 `Shadowsocks`、`VMess`、`VLESS (XTLS-Vision / Reality)`、`Trojan`、`Hysteria2`、`TUIC` 与 `WireGuard`，并能自动识别 Base64、SIP008、Clash YAML 等几乎全部主流梯子订阅格式。

然而，iOS 端配置失败与财产安全事故往往并非出在代理协议本身，而是栽在**外区 Apple ID 的错误登录位置**、**全局路由模式选错**以及 **iOS 后台 50MB 内存配额闪退**三大环节。下文将逐一拆解标准安全边界与工程调优步骤。

## 一、App Store 非国区官方购买与账户安全红线

由于中国大陆区 App Store 未上架跨境代理类工具，获取正版 Shadowrocket 必须通过美国、中国香港、日本或新加坡等非国区 Apple App Store（官方唯一商店链接：`https://apps.apple.com/us/app/shadowrocket/id932747118`）。在操作外区账号时，**必须彻底分清 iOS 系统中两套相互独立的登录权限边界**，这是保护个人设备不被黑产锁死的生命线：

### 严禁在「系统设置 -> iCloud」登录任何非本人注册的共享账号

许多新手从第三方店铺或社交群组获取“带已购小火箭的共享外区 Apple ID”后，直接点开手机**「设置（Settings）」最顶部的个人头像栏（Apple 账户 / iCloud）**退出自己的主号并填入陌生账号。这种操作潜藏极高风险：

- 一旦在系统设置顶层登录 Apple ID，手机会自动将该账号与 **iCloud 云同步**及**「查找我的 iPhone（Find My）」**硬件激活锁绑定。
- 不仅你本机的通讯录与相册可能意外上传至他人云端，不法号商更可随时在网页端将你的 iPhone / iPad 远程标记为“丢失模式”并锁死屏幕，进而索要数百至上千元“解锁赎金”，连苹果官方客服在无原始购机发票的情况下也难以强制解绑。

### 正确的官方获取路径与正版特征核对

1. **首选方案（永久省心）**：在 Apple 官网自行注册一个归属你本人邮箱与手机号的美区或港区 Apple ID，通过正规官方礼品卡（Apple Gift Card）充值 3 美元买断，资产永久归自己所有，后续更新软件再无求人之忧。
2. **严格限定在「App Store 商店图标」内部切换**：无论使用自建外区号还是临时借用朋友账号，**全程只打开手机桌面上的蓝色「App Store」商店图标** -> 点击右上角头像 -> 滑到页面最底部点击「退出登录」 -> 回到顶部输入外区 Apple ID 与密码（若弹出 Apple ID 安全升级提示，选择「其他选项 -> 不升级」跳过手机号双重绑定） -> 下载完成后立即在 App Store 内退回自己的国区主账号。
3. **三要素验真防高仿应用**：App Store 搜索结果中也偶有名字相似、图标刻意模仿火箭图案的昂贵内购壳应用。点击获取前务必核对三项唯一指纹——应用全称严格为 **`Shadowrocket`**（无多余后缀）、开发者署名为 **`Shadow Launch Technology Limited`**、链接 App ID 为 **`id932747118`**（美区定价 `$2.99` 一次性买断，绝无“每周自动续费 $9.99”字样）。
4. **Apple Silicon Mac 与 Apple TV 通用红利**：同一 Apple ID 购买一次后，搭载 M1–M4 芯片的 Mac 电脑可直接在 Mac App Store 的「iPhone 与 iPad App」分类中免费下载安装；搭载 tvOS 17 及以上系统的 Apple TV 也可登录同一商店账号直接安装客厅大屏版本。

## 二、Subscribe 订阅导入、连通性测试与自动更新

首次打开 Shadowrocket 时，iOS 系统会弹出**“无线数据”**联网权限询问，**请务必选择「无线局域网与蜂窝网络」**（若误点“不允许”或“仅 WLAN”，后续会导致户外 5G 流量下无法更新订阅甚至全部节点无网）。

### 标准订阅导入流程（优先于单节点二维码）

虽然服务商后台大多提供“一键导入 Shadowrocket”按钮（底层通过 `sub://` URL Scheme 唤起 App），但当 Safari 浏览器拦截跳转或安装了多个代理客户端抢占协议时，**手动添加 `Subscribe` 订阅分组**是最可靠的通用方式：

1. 在服务商用户面板复制 **Shadowrocket 专属订阅链接**或**通用订阅 URL**（注意以 `https://` 开头，切勿只复制半截字符）。
2. 打开 Shadowrocket 首页，点击左上角扫码图标旁或右上角的 **`+` 号**进入添加节点界面。
3. 点击第一行**「类型（Type）」**，将默认的 `Shadowsocks` 切换为列表下方的 **`Subscribe`（订阅）**。
4. 在**「URL」**输入框粘贴订阅地址；在**「备注（Remarks）」**栏填入便于识别的服务商名称（方便同时维护主备两家订阅时折叠区分）；点击右上角**「保存 / 完成」**。
5. 返回首页后，Shadowrocket 会自动发起 HTTPS 请求拉取全部节点并按备注折叠归组。点击列表上方的**「连通性测试」**，软件会向各节点并发发送真实连接探测并返回毫秒数（如 `68 ms`、`145 ms`）。看到绿色数字即代表握手畅通，点选一个目标节点使其左侧亮起橙色标记。

### 配置订阅自动更新与排序防失联

服务商日常维护线路、更换抗封锁入口 IP 或上线新节点时，旧的本地缓存 IP 会直接失效。请立即前往底部导航栏**「设置 -> 订阅（Subscribe）」**调整三项开关：

- **开启「打开时更新」**：每次从后台彻底冷启动打开 Shadowrocket 主界面时自动静默同步最新节点表（建议关闭「自动后台更新」中过于频繁的轮询，既省电又避免挂着失效代理时拉取超时）。
- **按需选择「优先通过代理更新」的关闭状态**：建议保持**默认直连更新订阅**（即不强制走当前代理更新），防止当前选中的节点恰好宕机时陷入“节点挂了 -> 更新订阅还要走这个挂掉的节点 -> 永远更新不下来”的死锁。若遇本地运营商 DNS 污染订阅域名，再参阅[订阅更新失败原因与排查](/network/subscription-update-troubleshooting/)切换网络刷新。
- **节点排序**：可按习惯开启「按延迟排序」或保持服务商原始分组顺序（保留原始顺序更易区分香港、日本、新加坡、美国与倍率标识）。

## 三、全局路由四模式解析：为什么必须选「配置（Config）」？

在 Shadowrocket 首页连接开关正下方有一栏**「全局路由（Global Routing）」**，点开可见四个选项。大量用户反馈“连上小火箭后微信发不出图片、淘宝加载极慢、套餐 100GB 流量三天见底”，90% 都是因为把这里误设成了「代理」：

| 全局路由选项 | 底层流量转发逻辑 | 真实体验影响与适用边界 |
| :--- | :--- | :--- |
| **配置（Config）** | **日常唯一标准选项**：严格按照当前激活的规则配置文件（`.conf`）按域名后缀、关键词及 `GEOIP,CN` 进行智能分流。 | 国内 App、网银、视频站与 `deepseek.com` 走手机本地宽带/5G 直连（零流量损耗、满速低延迟）；仅海外网站与指定 AI 域名走选定代理节点。 |
| **代理（Proxy）** | 无视一切国内外分流规则，将整台 iPhone / iPad 的所有网络请求（系统内网保留地址除外）100% 强制塞入当前选中的单一海外节点。 | 国内应用全部绕地球半圈折返国内，不仅网速骤降、触发异地登录风控，刷半小时国内短视频就会白白烧掉数 GB 套餐流量。**仅限临时几分钟排查冷门海外域名漏分流时使用！** |
| **直连（Direct）** | 保持系统 VPN 虚拟隧道挂载，但所有匹配流量均直接从物理网络发出，不经过远端代理服务器。 | 通常仅用于配合本地抓包调试或观察原始域名请求日志，日常无需开启。 |
| **场景（Scene）** | 根据当前连接的 **Wi-Fi SSID 名称**或**蜂窝移动数据**状态，自动匹配预先绑定的不同路由模式、配置文件或指定节点。 | 进阶自动化利器：例如设定连接公司内部办公 Wi-Fi 时自动切为「直连」或专用配置，切回 5G 蜂窝网或家庭 Wi-Fi 时自动恢复「配置」分流。 |

### 如何为 AI 应用（ChatGPT / Claude）添加自定义置顶分流规则？

Shadowrocket 自带的默认配置文件（`default.conf`）已经涵盖了基础的 `GEOIP,CN,DIRECT` 与常见海外主流域名，但面对 `chatgpt.com`、`claude.ai` 或 `copilot.microsoft.com` 等新兴 AI 域名时，有时需要手动锁定规则或指定直连。操作无需编写代码：

1. 切换到 Shadowrocket 底部**「配置（Config）」**标签页，点击当前正在使用的本地配置文件（通常带勾选标记）右侧的 **`i` 详情图标** -> 选择**「规则（Rules）」**。
2. 点击右上角 **`+` 号**新增规则：
   - 例如防止 DeepSeek 绕路：类型选 **`DOMAIN-SUFFIX`**，策略选 **`DIRECT`**，输入框填 `deepseek.com` 并保存。
   - 例如防止 Microsoft Copilot 跳回国内必应：类型选 **`DOMAIN-SUFFIX`**，策略选 **`PROXY`**，分别添加 `copilot.microsoft.com`、`sydney.bing.com` 与 `edgeservices.bing.com`。
3. 新增的规则会默认置于规则列表顶端优先匹配（规则引擎遵循**自上而下首次命中即终止**原则），返回首页断开再重连一次顶部开关即可立即生效。

## 四、iOS Network Extension 50MB 内存红线与高频排障表

与桌面电脑动辄拥有 16GB/32GB 内存不同，Apple 对 iOS / iPadOS 后台负责流量接管的系统扩展进程（**`PacketTunnelProvider` / Network Extension**）设定了极其严苛的硬件级内存配额——**一旦后台代理扩展占用的物理内存突破约 50MB（旧机型甚至更紧），iOS 内核看门狗会毫无预警地直接强杀该进程**，表现在界面上就是“用着用着顶部 VPN 图标突然消失，或者开关还在但整个手机断网假死”。

为了确保 Shadowrocket 在后台 24 小时稳定常驻，请务必遵守以下三条**低内存运行准则**：

1. **慎用第三方巨型“去广告神机规则”**：网上流传的部分懒人配置动辄塞入十几万条正则匹配与全量广告域名黑名单，加载瞬间就会吃掉 35MB 以上内存，再叠加高并发网页请求极易触顶崩溃。日常优先使用官方默认精简配置（`default.conf`）配合少量精准规则。
2. **日常关闭 HTTPS 解密（MitM）与全局抓包日志**：HTTPS 解密需要对每一个 TLS 会话动态签发证书并在内存中解包重组，仅限开发者临时抓包排障时开启，排障完毕后必须立刻关掉「HTTPS 解密」与「启用日志记录」。
3. **控制单协议高并发 UDP 连接**：在弱网环境下开启 BT 下载或异常高频 UDP 扫描会迅速撑爆连接状态表，建议开启 Shadowrocket「设置 -> UDP -> 转发」的同时避免挂着代理跑 P2P 下载。

### Shadowrocket 常见故障现象与速修对照表

| 常见异常症状 | 根因定位 | 标准解决步骤 |
| :--- | :--- | :--- |
| **点击连接开关提示无法添加 VPN 配置或按钮瞬间弹回** | 首次授权弹窗点了取消，或 iOS 系统 VPN 描述文件损坏，或处于儿童屏幕使用时间限制中。 | 前往 iOS 系统「设置 -> 通用 -> VPN 与设备管理 -> VPN」，删除里面的 Shadowrocket 配置项；再回 App 重新点连接开关，在弹窗点击「允许」并验证锁屏密码。 |
| **Wi-Fi 下一切正常，一出门切到 4G/5G 蜂窝流量就全部节点连不上且无法更新订阅** | 首次启动 App 时误关了 iOS 蜂窝移动数据联网权限。 | 打开 iOS 系统「设置 -> 蜂窝网络」（或滑到底部找到 Shadowrocket），将联网权限改为**「无线局域网与蜂窝数据」**。 |
| **连通性测试显示绿色低延迟（如 `55ms`），但 Safari 依然打不开海外网页** | 1. 手机系统时间不准导致 TLS 证书/协议校验失败；<br>2. 误选了订阅列表第一行仅用于展示“剩余流量：85GB / 到期时间”的虚假信息节点。 | 1. 在系统「设置 -> 通用 -> 日期与时间」开启「自动设置」；<br>2. 检查当前橙色圆点是否选在了真实的国家/地区节点上，而非顶部的套餐说明文字行。 |
| **打开 ChatGPT iOS 官方 App 提示 `Something went wrong` 或 `Unsupported Country`** | 1. 当前选中的是**香港节点**（OpenAI 官方不支持香港 IP）；<br>2. 分流规则漏掉了 `oaistatic.com` / `oaiusercontent.com` 或 QUIC 协议受阻。 | 1. 切换至**美国、日本或新加坡**节点；<br>2. 在 Shadowrocket「设置 -> 代理」中确认未强制绕过关键域名，或对照[ChatGPT 连接异常排查指南](/ai/chatgpt-connection-troubleshooting/)补全后缀规则。 |
| **开启小火箭后微信接收消息延迟严重或 App Store 下载更新极慢** | Apple 推送服务（APNs）与国内 CDN 域名被第三方激进配置文件误划入了海外代理通道。 | 在底部「配置」页点击「恢复默认配置」切回官方纯净 `default.conf`（全局路由保持「配置」），让 Apple 国内 CDN 与腾讯系域名回归本地直连。 |
