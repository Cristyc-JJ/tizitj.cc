export type SoftwareKind = 'client' | 'core';

export interface ClientRecord {
  id: string;
  slug: string;
  name: string;
  kind: SoftwareKind;
  kindLabel: '图形代理客户端' | '底层代理内核';
  logo: string;
  platforms: ('Windows' | 'macOS' | 'Linux' | 'iOS' | 'Android' | 'Apple TV')[];
  license: string;
  officialSite: string;
  officialRepo: string | null;
  officialReleaseUrl: string | null;
  officialStoreUrl: string | null;
  coreEngine: string;
  protocolsSupported: string[];
  summary: string;
  keyFeatures: string[];
  installGuideSummary: string;
  subscriptionImportMethod: string;
  commonPitfalls: string[];
  tutorialPath: string;
  verifiedAt: string;
}

export const CLIENTS: ClientRecord[] = [
  {
    id: 'clash-verge-rev',
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    kind: 'client',
    kindLabel: '图形代理客户端',
    logo: '/assets/clients/clash-verge-rev.png',
    platforms: ['Windows', 'macOS', 'Linux'],
    license: 'GPL-3.0',
    officialSite: 'https://www.clashverge.dev/',
    officialRepo: 'https://github.com/clash-verge-rev/clash-verge-rev',
    officialReleaseUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
    officialStoreUrl: null,
    coreEngine: '内置 Mihomo (Clash Meta) 内核',
    protocolsSupported: ['Trojan', 'VLESS', 'VMess', 'Shadowsocks', 'Hysteria2', 'TUIC', 'WireGuard'],
    summary:
      '基于 Tauri 2 与 Rust 构建的跨平台桌面代理客户端，接棒原 Clash Verge 持续活跃维护，内存占用明显低于传统 Electron 客户端，原生内置 Mihomo 内核。',
    keyFeatures: [
      'Tauri 轻量级架构，Windows / macOS (Intel & Apple Silicon) / Linux 全桌面覆盖',
      '一键开启服务模式虚拟网卡（TUN 模式）与系统代理切换',
      '支持订阅覆写（Merge / Script）与延迟并发测试、可视化分流规则检查'
    ],
    installGuideSummary:
      'Windows 推荐下载 x64-setup.exe（NSIS 安装包）；macOS Apple 芯片选 aarch64.dmg，Intel 芯片选 x64.dmg。首次打开若提示安全拦截，请在系统隐私与安全性中放行。',
    subscriptionImportMethod:
      '复制服务商提供的 Clash / Mihomo 通用订阅 URL -> 打开软件左侧「订阅」-> 粘贴链接点击「导入」并选中激活 -> 前往「设置」开启「系统代理」。',
    commonPitfalls: [
      '开启 TUN 模式失败：需在「设置 -> TUN 模式」中先点击安装并授权「服务模式（Service Mode）」或以管理员权限运行。',
      '切勿从搜索引擎竞价广告中的仿冒“中文网”下载安装包，务必认准 GitHub 官方仓库。'
    ],
    tutorialPath: '/clients/clash-verge-rev/',
    verifiedAt: '2026-12-20'
  },
  {
    id: 'shadowrocket',
    slug: 'shadowrocket',
    name: 'Shadowrocket',
    kind: 'client',
    kindLabel: '图形代理客户端',
    logo: '/assets/clients/shadowrocket.jpg',
    platforms: ['iOS', 'macOS', 'Apple TV'],
    license: 'App Store 商业买断软件 ($2.99)',
    officialSite: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    officialRepo: null,
    officialReleaseUrl: null,
    officialStoreUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    coreEngine: 'Shadowrocket 自研多协议网络栈',
    protocolsSupported: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC', 'WireGuard'],
    summary:
      'iOS 与 iPadOS 生态普及率极高的专业规则代理客户端（俗称“小火箭”），买断价格 2.99 美元，兼容 Apple Silicon Mac 与 Apple TV，协议跟进速度快。',
    keyFeatures: [
      '支持几乎全部主流梯子订阅格式（自动识别 Base64、Clash YAML、SIP008 等）',
      '低内存 Network Extension 实现，满足 iOS 后台严苛内存配额限制',
      '支持按域名、IP-CIDR、GeoIP 分流及 HTTPS 解密排障观察'
    ],
    installGuideSummary:
      '仅在非中国大陆区 Apple App Store 官方上架（开发者：Shadow Launch Technology Limited）。需使用美区/港区等个人自建 Apple ID 登录 App Store 搜索购买下载。',
    subscriptionImportMethod:
      '在服务商面板点击「一键导入 Shadowrocket」，或复制订阅 URL -> 打开 App 右上角「+」-> 类型选「Subscribe」-> 粘贴 URL 保存 -> 全局路由设为「配置」。',
    commonPitfalls: [
      '切勿在手机「设置 -> iCloud」登录陌生共享 Apple ID，以防设备被远程锁死勒索；仅可在 App Store 商店应用内临时登录或自注册外区账号。',
      'Android 平台不存在官方 Shadowrocket，任何安卓版“小火箭安装包”均为李鬼仿冒软件。'
    ],
    tutorialPath: '/clients/shadowrocket/',
    verifiedAt: '2026-12-20'
  },
  {
    id: 'stash',
    slug: 'stash',
    name: 'Stash',
    kind: 'client',
    kindLabel: '图形代理客户端',
    logo: '/assets/clients/stash.jpg',
    platforms: ['iOS', 'macOS', 'Apple TV'],
    license: 'App Store 商业买断软件',
    officialSite: 'https://stash.ws/',
    officialRepo: 'https://github.com/StashNetworks',
    officialReleaseUrl: null,
    officialStoreUrl: 'https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349',
    coreEngine: '原生兼容 Clash / Mihomo YAML 语法引擎',
    protocolsSupported: ['Trojan', 'VMess', 'VLESS', 'Shadowsocks', 'Hysteria2', 'TUIC', ' Snell'],
    summary:
      '专为 Apple 全生态（iOS / iPadOS / macOS / tvOS）打造的原版 Clash 配置语法兼容客户端，支持 iCloud 多端配置同步、策略组测速与流媒体状态面板。',
    keyFeatures: [
      '100% 原生解析 Clash YAML 订阅配置与 Rule Provider 规则集，无需后端订阅转换',
      '支持 iCloud 跨 iPhone、iPad、Mac 与 Apple TV 无缝同步覆写配置',
      '内置直观的实时网络请求监控与按应用/SSID 无线网自动切换策略'
    ],
    installGuideSummary:
      '通过非国区 Apple App Store 官方获取（或 macOS 官网独立授权版本），一次 App Store 购买可在同一 Apple ID 下的 iOS 与 tvOS 设备通用。',
    subscriptionImportMethod:
      '直接复制 Clash 格式订阅链接 -> 在 Stash 配置文件页选择「从 URL 下载」-> 下载完成后点击同步并在首页启动连接。',
    commonPitfalls: [
      '大型 Rule-Set 规则集过多可能触发 iOS Network Extension 50MB 内存上限导致闪退，建议精简广告拦截规则集规模。'
    ],
    tutorialPath: '/clients/stash/',
    verifiedAt: '2026-12-20'
  },
  {
    id: 'v2rayn',
    slug: 'v2rayn',
    name: 'v2rayN',
    kind: 'client',
    kindLabel: '图形代理客户端',
    logo: '/assets/clients/v2rayn.png',
    platforms: ['Windows', 'Linux', 'macOS'],
    license: 'GPL-3.0',
    officialSite: 'https://github.com/2dust/v2rayN',
    officialRepo: 'https://github.com/2dust/v2rayN',
    officialReleaseUrl: 'https://github.com/2dust/v2rayN/releases',
    officialStoreUrl: null,
    coreEngine: '模块化支持 Xray-core / sing-box / Mihomo 多内核切换',
    protocolsSupported: ['VLESS (XTLS-Vision/Reality)', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'Socks'],
    summary:
      '由 2dust 团队长期维护的老牌开源图形客户端，现已升级至基于 Avalonia UI 的跨平台 7.x 架构，支持自由切换 Xray-core 与 sing-box 双主力内核。',
    keyFeatures: [
      '同时内置 Xray 与 sing-box 内核，对 VLESS Reality、Hysteria2 等前沿协议兼容性极强',
      '细粒度自定义路由规则、批量真连接延迟测试与吞吐测速',
      '支持系统代理与基于 sing-box 的桌面 TUN 虚拟网卡模式'
    ],
    installGuideSummary:
      '前往 GitHub Releases 下载含内核与运行时的 SelfContained 压缩包（例如 v2rayN-windows-64-SelfContained.zip），解压至非中文无空格目录运行。',
    subscriptionImportMethod:
      '顶部菜单「订阅分组 -> 订阅分组设置 -> 添加」填入 URL，随后点击「更新全部订阅（不通过代理）」，底部状态栏将系统代理设为「自动配置系统代理」。',
    commonPitfalls: [
      '开启底部「Tun 模式」开关时，必须右键以管理员身份启动 v2rayN，否则无法创建虚拟网卡路由。',
      '电脑本地系统时间误差超过 90 秒会导致 VMess 或 TLS 握手全部失败，请开启自动同步时间。'
    ],
    tutorialPath: '/clients/v2rayn/',
    verifiedAt: '2026-12-20'
  },
  {
    id: 'v2rayng',
    slug: 'v2rayng',
    name: 'v2rayNG',
    kind: 'client',
    kindLabel: '图形代理客户端',
    logo: '/assets/clients/v2rayng.png',
    platforms: ['Android'],
    license: 'GPL-3.0',
    officialSite: 'https://github.com/2dust/v2rayNG',
    officialRepo: 'https://github.com/2dust/v2rayNG',
    officialReleaseUrl: 'https://github.com/2dust/v2rayNG/releases',
    officialStoreUrl: 'https://play.google.com/store/apps/details?id=com.v2ray.ang',
    coreEngine: 'Xray-core',
    protocolsSupported: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'WireGuard', 'Hysteria2'],
    summary:
      'Android 平台历史最久、最纯净轻量的开源 Xray 客户端，无任何广告与多余后台服务，支持分应用代理（Per-App Proxy）与二维码快捷导入。',
    keyFeatures: [
      '安装包体积小巧，对新旧 Android 系统与国产 ROM 后台兼容性极佳',
      '支持「分应用代理」，可精确指定仅浏览器或特定 AI App 走代理通道',
      '按 ABI 拆分 APK，现代 64 位安卓手机优先选用 arm64-v8a 版本'
    ],
    installGuideSummary:
      '从 GitHub Releases 下载带 arm64-v8a 标识的 APK（或通用 universal.apk），亦可通过 Google Play 官方商店安装。',
    subscriptionImportMethod:
      '左上角菜单 ->「订阅分组设置」-> 右上角「+」填入备注与订阅链接 -> 返回主界面点击右上角三点菜单选择「更新订阅」-> 点击右下角按钮连接。',
    commonPitfalls: [
      '注意 v2rayNG 原生面向 V2Ray/Xray Base64 通用订阅；若服务商仅提供纯 Clash YAML 链接，建议改用 FlClash 或在面板复制通用订阅地址。'
    ],
    tutorialPath: '/clients/android-compatibility/',
    verifiedAt: '2026-12-20'
  },
  {
    id: 'hiddify',
    slug: 'hiddify',
    name: 'Hiddify',
    kind: 'client',
    kindLabel: '图形代理客户端',
    logo: '/assets/clients/hiddify.jpg',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    license: 'GPL-3.0',
    officialSite: 'https://hiddify.com/',
    officialRepo: 'https://github.com/hiddify/hiddify-app',
    officialReleaseUrl: 'https://github.com/hiddify/hiddify-app/releases',
    officialStoreUrl: 'https://apps.apple.com/us/app/hiddify-proxy-vpn/id6596777532',
    coreEngine: 'sing-box 核心引擎',
    protocolsSupported: ['VLESS', 'VMess', 'Trojan', 'Hysteria2', 'TUIC', 'Shadowsocks', 'SSH', 'WireGuard'],
    summary:
      '基于 Flutter 与 sing-box 内核构建的全平台开源免费客户端，界面极简直观（大圆键一键启停），对零基础新手非常友好，同时覆盖五大操作系统。',
    keyFeatures: [
      '真正一套 UI 贯通 Windows、macOS、Linux、Android 与外区 iOS App Store（免费无内购）',
      '自动兼容 Clash、Sing-box 与 V2Ray 多种主流订阅链接格式',
      '预设地区分流规则，开箱即用无需编写复杂配置文件'
    ],
    installGuideSummary:
      '在 GitHub Releases 按当前操作系统下载对应安装包（Windows 选 Windows.Setup.x64.Msix 或 Exe，安卓选 android.arm64.apk）。',
    subscriptionImportMethod:
      '复制订阅 URL -> 点击首页顶部「+ 新配置」-> 选择「从剪贴板添加」-> 点击屏幕中央大圆按钮自动测速并连接。',
    commonPitfalls: [
      '首次打开请在设置中确认「地区」设为「中国（cn）」，否则国内网站可能被一并转发导致国内网速变慢。'
    ],
    tutorialPath: '/clients/android-compatibility/',
    verifiedAt: '2026-12-20'
  },
  {
    id: 'flclash',
    slug: 'flclash',
    name: 'FlClash',
    kind: 'client',
    kindLabel: '图形代理客户端',
    logo: '/assets/clients/flclash.webp',
    platforms: ['Android', 'Windows', 'macOS', 'Linux'],
    license: 'GPL-3.0',
    officialSite: 'https://github.com/chen08209/FlClash',
    officialRepo: 'https://github.com/chen08209/FlClash',
    officialReleaseUrl: 'https://github.com/chen08209/FlClash/releases',
    officialStoreUrl: null,
    coreEngine: 'Mihomo (Clash Meta) 内核',
    protocolsSupported: ['Trojan', 'VLESS', 'VMess', 'Shadowsocks', 'Hysteria2', 'TUIC'],
    summary:
      '基于 Flutter Material You 现代设计语言与 Mihomo 内核开发的多端客户端，是目前停更的 Clash for Android (CFA) 在安卓端最受推崇的开源替代方案。',
    keyFeatures: [
      '完美继承 Clash YAML 订阅生态，同时支持 Android 手机/平板与桌面系统',
      'Material 3 自适应响应式卡片界面，支持仪表盘实时流量速率曲线与分应用代理',
      '内置 WebDAV 多设备配置备份同步功能'
    ],
    installGuideSummary:
      'Android 手机前往 GitHub Releases 下载 FlClash-*-android-arm64-v8a.apk 安装，并在手机电池管理中允许其后台常驻。',
    subscriptionImportMethod:
      '进入底部/侧边「配置」标签 -> 点击右下角「+」-> 选择「URL」粘贴服务商 Clash 订阅地址 -> 保存后回到「仪表盘」开启运行开关。',
    commonPitfalls: [
      '国产定制安卓系统（HyperOS / ColorOS / HarmonyOS 兼容层）若锁屏断连，需在系统电池优化里将 FlClash 设为“无限制”。'
    ],
    tutorialPath: '/clients/android-compatibility/',
    verifiedAt: '2026-12-20'
  },
  {
    id: 'nekobox',
    slug: 'nekobox',
    name: 'NekoBox for Android',
    kind: 'client',
    kindLabel: '图形代理客户端',
    logo: '/assets/clients/nekobox.png',
    platforms: ['Android'],
    license: 'GPL-3.0',
    officialSite: 'https://github.com/MatsuriDayo/NekoBoxForAndroid',
    officialRepo: 'https://github.com/MatsuriDayo/NekoBoxForAndroid',
    officialReleaseUrl: 'https://github.com/MatsuriDayo/NekoBoxForAndroid/releases',
    officialStoreUrl: null,
    coreEngine: 'sing-box 核心引擎',
    protocolsSupported: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC', 'WireGuard', 'NaïveProxy'],
    summary:
      '由 MatsuriDayo 维护的 Android 端极客向通用代理工具，基于 sing-box 引擎构建，支持链式代理（前置/落地转发）、插件扩展与灵活路由规则编排。',
    keyFeatures: [
      '支持几乎所有现代抗封锁协议与自定义 JSON 配置调优',
      '内置链式代理（Chain Proxy）能力，便于把机场节点作为前置跳板连接自建静态住宅 IP',
      '详细的连接日志与路由测试器，适合技术用户深度排障'
    ],
    installGuideSummary:
      '从 GitHub Releases 下载 arm64-v8a 最新版 APK 安装，注意区分 NekoBoxForAndroid 与已归档的旧桌面分支。',
    subscriptionImportMethod:
      '左上角菜单 ->「分组」-> 右上角新建分组，类型选「订阅」并粘贴订阅链接 -> 点击「更新」拉取节点列表。',
    commonPitfalls: [
      '配置项较为专业，普通零基础安卓用户若只需一键导入 Clash 订阅，优先推荐 FlClash 或 Hiddify。'
    ],
    tutorialPath: '/clients/android-compatibility/',
    verifiedAt: '2026-12-20'
  },
  {
    id: 'mihomo',
    slug: 'mihomo',
    name: 'Mihomo (原 Clash.Meta)',
    kind: 'core',
    kindLabel: '底层代理内核',
    logo: '/assets/clients/mihomo.png',
    platforms: ['Windows', 'macOS', 'Linux', 'Android'],
    license: 'GPL-3.0',
    officialSite: 'https://wiki.metacubex.one/',
    officialRepo: 'https://github.com/MetaCubeX/mihomo',
    officialReleaseUrl: 'https://github.com/MetaCubeX/mihomo/releases',
    officialStoreUrl: null,
    coreEngine: 'Go 语言编写的规则代理核心引擎（无自带桌面 GUI，可配 Web 面板）',
    protocolsSupported: ['Trojan', 'VLESS (Vision/Reality)', 'VMess', 'Shadowsocks', 'Hysteria2', 'TUIC', 'WireGuard', 'SSH'],
    summary:
      '当前中文规则分流生态事实上的核心底层引擎（驱动着 Clash Verge Rev、FlClash、OpenClash 等众多外壳），本身为命令行程序并暴露 RESTful 控制接口。',
    keyFeatures: [
      '强大的 GEOSITE / GEOIP / RULE-SET 高性能分流引擎与 Fake-IP 无泄露 DNS 处理',
      '支持 Smart / URL-Test / Fallback 等自动化健康检查策略组',
      '可直接运行于 Linux 服务器、软路由（OpenWrt）与 NAS 容器环境'
    ],
    installGuideSummary:
      '普通桌面与手机用户无需单独安装 Mihomo 裸内核（安装 Clash Verge Rev 或 FlClash 即已内置）；Linux / 软路由用户从 Releases 下载对应架构二进制文件。',
    subscriptionImportMethod:
      '将服务商提供的 YAML 保存为 config.yaml，执行 `./mihomo -d .` 启动，并搭配 Metacubexd 等开源 Web 面板通过 9090 端口管理。',
    commonPitfalls: [
      '请准确区分“图形客户端”与“代理内核”：直接双击下载的 mihomo.exe 只会闪出黑框命令行，桌面日常使用请下载 Clash Verge Rev。'
    ],
    tutorialPath: '/clients/clash-verge-rev/',
    verifiedAt: '2026-12-20'
  },
  {
    id: 'sing-box',
    slug: 'sing-box',
    name: 'sing-box',
    kind: 'core',
    kindLabel: '底层代理内核',
    logo: '/assets/clients/sing-box.png',
    platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Apple TV'],
    license: 'GPL-3.0',
    officialSite: 'https://sing-box.sagernet.org/',
    officialRepo: 'https://github.com/SagerNet/sing-box',
    officialReleaseUrl: 'https://github.com/SagerNet/sing-box/releases',
    officialStoreUrl: 'https://apps.apple.com/us/app/sing-box-vt/id6673731168',
    coreEngine: '新一代通用网络代理平台核心（同时提供官方移动/Apple 图形外壳）',
    protocolsSupported: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC', 'ShadowTLS', 'Naïve', 'WireGuard'],
    summary:
      '由 SagerNet 打造的模块化现代通用代理内核（亦是 Hiddify 与 NekoBox 的底层引擎），采用清晰的 JSON 结构化配置与高效率内置 TUN 协议栈。',
    keyFeatures: [
      '高性能系统级 TUN 栈实现（system / gvisor / mixed 三栈可选），吞吐损耗低',
      '在 Apple App Store 与 Google Play 同时提供官方免费图形应用（需自行导入 JSON Profile）',
      '持续推进路由与 DNS 规则现代化标准（SRS 二进制规则集加载极快）'
    ],
    installGuideSummary:
      '进阶用户可从 GitHub Releases、Homebrew、winget 或外区 App Store 获取官方版本；新手若使用机场 Clash 订阅建议搭配 Hiddify 外壳。',
    subscriptionImportMethod:
      '需服务商面板原生支持导出 sing-box JSON 订阅链接（或使用可信本地订阅转换工具），在 Profiles 页新建 Remote Profile 导入。',
    commonPitfalls: [
      'sing-box 版本迭代中会清理旧版废弃 JSON 字段（如旧版 inbound DNS 写法），升级大版本前建议先校验配置兼容性。'
    ],
    tutorialPath: '/network/system-proxy-vs-tun/',
    verifiedAt: '2026-12-20'
  }
];
