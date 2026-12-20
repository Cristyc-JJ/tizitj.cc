export interface KeywordMapItem {
  url: string;
  pageTitle: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: '综合选购导航' | '时效总结前瞻' | '细分场景对比' | '单品牌核验' | '客户端与技术排障';
  parentHub: string;
  internalLinkTargets: string[];
  differentiationAsset: string;
  evidenceSource: string;
  updateSchedule: string;
}

export const KEYWORD_MAP: KeywordMapItem[] = [
  {
    url: '/',
    pageTitle: '权威梯子推荐｜梯子推荐排行榜：2026 年度总结与 2027 好用梯子选购指南',
    primaryKeyword: '梯子推荐',
    secondaryKeywords: ['权威梯子推荐', '梯子选购指南', '梯子品牌对比'],
    searchIntent: '综合选购导航',
    parentHub: '/',
    internalLinkTargets: ['/ranking/', '/reviews/edge-nova/', '/annual/2026/', '/annual/2027/', '/compare/plans/', '/clients/', '/ai/'],
    differentiationAsset: '14 板块非对称光学棱镜门户 + 首屏直出推荐总榜与边缘节点年付折算透明卡',
    evidenceSource: '12 家品牌 2026-12-20 连通核验与公开套餐台账',
    updateSchedule: '每月例行核验及套餐变动即时修订'
  },
  {
    url: '/ranking/',
    pageTitle: '梯子推荐排行榜 2026—2027｜热门梯子品牌与套餐比较',
    primaryKeyword: '梯子推荐排行榜',
    secondaryKeywords: ['梯子推荐榜', '机场排行榜', '梯子排名评价标准'],
    searchIntent: '综合选购导航',
    parentHub: '/',
    internalLinkTargets: ['/reviews/edge-nova/', '/reviews/', '/compare/plans/', '/compare/value/', '/guide/how-to-evaluate-rankings/'],
    differentiationAsset: '四维实时筛选横向排名表 + 商业置顶与 S/A/B 客观资料透明度评分严格分离',
    evidenceSource: 'ranking.ts 100 分制公开参数核验细则',
    updateSchedule: '每双周复核入口状态与优惠码'
  },
  {
    url: '/annual/2026/',
    pageTitle: '2026 年度梯子总结｜品牌资料复盘、价格结构与线路观察',
    primaryKeyword: '2026 梯子推荐',
    secondaryKeywords: ['2026 年度梯子总结', '2026 梯子价格观察', '2026 梯子品牌复盘'],
    searchIntent: '时效总结前瞻',
    parentHub: '/',
    internalLinkTargets: ['/ranking/', '/annual/2027/', '/compare/plans/', '/reviews/edge-nova/', '/clients/'],
    differentiationAsset: '明确标注截至 2026-12-20 统计边界 + 四大价格带实证分布与协议迁移时间线',
    evidenceSource: 'price-history.ts 与 sources.ts 核验日志',
    updateSchedule: '2026 年末归档定稿，跨年补充修正'
  },
  {
    url: '/annual/2027/',
    pageTitle: '2027 梯子推荐前瞻｜稳定、高速、好用梯子选购指南',
    primaryKeyword: '2027 梯子推荐',
    secondaryKeywords: ['2027 梯子前瞻', '2027 梯子选购指南', '2027 梯子预算规划'],
    searchIntent: '时效总结前瞻',
    parentHub: '/',
    internalLinkTargets: ['/ranking/', '/compare/annual-vs-monthly/', '/guide/pre-purchase-checklist/', '/ai/ai-tools-network-comparison/'],
    differentiationAsset: '2027 三档预算分配模型 + VLESS/Hysteria2 现代客户端升级路线与 AI 长连接选线建议',
    evidenceSource: '当前已公开跨年套餐条款与主流开源客户端路线图',
    updateSchedule: '按季度跟踪修正前瞻假设'
  },
  {
    url: '/guide/easy-to-use/',
    pageTitle: '好用梯子推荐与新手选择标准｜一键订阅与低学习成本评估',
    primaryKeyword: '好用梯子',
    secondaryKeywords: ['好用梯子推荐', '新手梯子推荐', '一键导入梯子'],
    searchIntent: '细分场景对比',
    parentHub: '/ranking/',
    internalLinkTargets: ['/clients/clash-verge-rev/', '/clients/hiddify/', '/reviews/edge-nova/', '/reviews/kuaili/'],
    differentiationAsset: '新手友好度四维核查表（订阅格式通用性/月付试错门槛/设备限制/排障难度）',
    evidenceSource: 'brands.ts 与 clients.ts 兼容性数据',
    updateSchedule: '每月复查'
  },
  {
    url: '/guide/stability/',
    pageTitle: '稳定梯子推荐与可靠性判断方法｜专线架构与入口冗余解析',
    primaryKeyword: '稳定梯子',
    secondaryKeywords: ['稳定梯子推荐', '晚高峰稳定梯子', '抗抖动专线梯子'],
    searchIntent: '细分场景对比',
    parentHub: '/ranking/',
    internalLinkTargets: ['/network/iepl-iplc-bgp/', '/network/peak-hour-factors/', '/reviews/edge-nova/', '/reviews/shandianshu/'],
    differentiationAsset: '晚高峰稳定性四层架构判据（跨境专线/多入口容灾/1x 透明倍率/本地双时段复测表）',
    evidenceSource: 'brands.ts 线路架构核验与网络工程原理',
    updateSchedule: '每月复查'
  },
  {
    url: '/guide/speed/',
    pageTitle: '高速梯子推荐与线路选择方法｜带宽、延迟与 4K 吞吐量拆解',
    primaryKeyword: '高速梯子',
    secondaryKeywords: ['高速梯子推荐', '4K 流媒体梯子', '低延迟专线梯子'],
    searchIntent: '细分场景对比',
    parentHub: '/ranking/',
    internalLinkTargets: ['/network/bandwidth-vs-speed/', '/network/latency-jitter-loss/', '/reviews/guangnianti/', '/reviews/sujie/'],
    differentiationAsset: '网页首包快 vs 4K 大吞吐快 vs 游戏低抖动的选线匹配矩阵',
    evidenceSource: '协议传输特性与公开专线参数',
    updateSchedule: '每月复查'
  },
  {
    url: '/guide/budget/',
    pageTitle: '便宜梯子推荐与预算分析｜¥15 月付档与百元内轻量年付实算',
    primaryKeyword: '便宜梯子',
    secondaryKeywords: ['便宜梯子推荐', '15元月付梯子', '低价年付梯子避坑'],
    searchIntent: '细分场景对比',
    parentHub: '/ranking/',
    internalLinkTargets: ['/compare/low-price-traps/', '/compare/annual-vs-monthly/', '/reviews/kuaili/', '/reviews/kexinyun/', '/reviews/edge-nova/'],
    differentiationAsset: '真实单月现金流支出 vs 年付折算单价对照表 + 不退款条款风险提示',
    evidenceSource: 'plans.ts 标价与优惠码核实记录',
    updateSchedule: '每双周核对优惠码状态'
  },
  {
    url: '/compare/value/',
    pageTitle: '性价比梯子推荐与套餐成本比较｜每 GB 有效单价与倍率核算',
    primaryKeyword: '性价比梯子',
    secondaryKeywords: ['性价比梯子推荐', '梯子每GB多少钱', '流量倍率成本计算'],
    searchIntent: '细分场景对比',
    parentHub: '/compare/plans/',
    internalLinkTargets: ['/compare/plans/', '/compare/100gb-real-cost/', '/ranking/'],
    differentiationAsset: '内嵌「套餐月均成本计算器」与「流量倍率有效成本计算器」双交互工具',
    evidenceSource: 'plans.ts 全量已公开 GB 配额套餐',
    updateSchedule: '随套餐表同步更新'
  },
  {
    url: '/compare/plans/',
    pageTitle: '梯子套餐价格横向比较｜12 家品牌月付、年付与不限时流量总表',
    primaryKeyword: '梯子套餐',
    secondaryKeywords: ['梯子价格对比', '梯子月付年付不限时套餐', '梯子优惠码汇总'],
    searchIntent: '细分场景对比',
    parentHub: '/',
    internalLinkTargets: ['/compare/value/', '/compare/renewal-reset-rules/', '/reviews/'],
    differentiationAsset: '严格固定按 月付 -> 年付 -> 一次性 排序的交互对比表 + 历史价格变动记录',
    evidenceSource: 'plans.ts 与 price-history.ts',
    updateSchedule: '每双周复核'
  },
  {
    url: '/reviews/',
    pageTitle: '12 家梯子品牌深度评测与资料档案库｜公开核验与未确认清单',
    primaryKeyword: '梯子评测',
    secondaryKeywords: ['梯子品牌档案', '梯子资料核验', '机场品牌评测'],
    searchIntent: '单品牌核验',
    parentHub: '/',
    internalLinkTargets: ['/reviews/edge-nova/', '/reviews/jilianyun/', '/reviews/guangnianti/', '/reviews/sujie/', '/ranking/'],
    differentiationAsset: '12 家品牌核验状态时间轴 + 已核实字段与待面板确认字段全透明汇总表',
    evidenceSource: 'sources.ts 2026-12-20 探测与公开档案交叉记录',
    updateSchedule: '每月例行巡检'
  },
  {
    url: '/clients/',
    pageTitle: '官方代理客户端与内核中心｜Windows / macOS / iOS / Android 正版入口',
    primaryKeyword: '梯子客户端',
    secondaryKeywords: ['Clash Verge Rev 官方下载', 'Shadowrocket 官方入口', 'sing-box Mihomo 区别'],
    searchIntent: '客户端与技术排障',
    parentHub: '/',
    internalLinkTargets: ['/clients/clash-verge-rev/', '/clients/shadowrocket/', '/clients/stash/', '/clients/v2rayn/', '/clients/android-compatibility/'],
    differentiationAsset: '应用商店式官方正版矩阵 + 严格区分图形客户端与底层内核 + 系统兼容查询器',
    evidenceSource: 'GitHub 官方开源仓库与 Apple App Store 官方页面',
    updateSchedule: '每月巡检仓库维护状态'
  },
  {
    url: '/ai/',
    pageTitle: '官方 AI 工具中心与网络连接指南｜ChatGPT / Gemini / Claude 分流排障',
    primaryKeyword: 'AI 工具网络连接指南',
    secondaryKeywords: ['ChatGPT 连接异常排查', 'Claude 节点要求', 'Google AI Studio 分流'],
    searchIntent: '客户端与技术排障',
    parentHub: '/',
    internalLinkTargets: ['/ai/chatgpt-connection-troubleshooting/', '/ai/gemini-ai-studio-requirements/', '/ai/claude-access-account-guide/', '/ai/ai-tools-network-comparison/'],
    differentiationAsset: '8 大官方 AI 官网直达与分流域名速查（含 DeepSeek 直连防绕路与 Copilot 防重定向）',
    evidenceSource: '各 AI 平台官方帮助文档地区支持列表',
    updateSchedule: '每月核查各平台支持地区变更'
  },
  {
    url: '/network/',
    pageTitle: '梯子节点与线路技术百科｜IEPL / IPLC / BGP、协议与晚高峰排障',
    primaryKeyword: '梯子节点',
    secondaryKeywords: ['梯子线路', 'IEPL 和 IPLC 区别', '系统代理与 TUN 模式'],
    searchIntent: '客户端与技术排障',
    parentHub: '/',
    internalLinkTargets: ['/network/iepl-iplc-bgp/', '/network/node-count-myth/', '/network/bandwidth-vs-speed/', '/network/system-proxy-vs-tun/'],
    differentiationAsset: '交互式跨境线路拓扑对比图解 + 11 篇无套话网络工程科普体系',
    evidenceSource: '计算机网络传输协议规范与实操排障经验',
    updateSchedule: '季度技术复审'
  },
  {
    url: '/airport/',
    pageTitle: '机场推荐与梯子推荐有什么区别？专线订阅制服务与传统 VPN 客观对比',
    primaryKeyword: '机场推荐',
    secondaryKeywords: ['机场排行榜', 'VPN 推荐', '机场和VPN区别'],
    searchIntent: '细分场景对比',
    parentHub: '/',
    internalLinkTargets: ['/ranking/', '/compare/plans/', '/clients/', '/guide/complete-selection-guide/'],
    differentiationAsset: '专线订阅制机场 vs 商业一体式 VPN 10 维技术与计费模型对照表',
    evidenceSource: '两类产品公开协议、客户端架构与计费条款',
    updateSchedule: '季度更新'
  },
  {
    url: '/faq/',
    pageTitle: '梯子选购与配置常见问题库（FAQ）｜计费、线路、订阅导入与 AI 访问直答',
    primaryKeyword: '梯子常见问题',
    secondaryKeywords: ['梯子订阅更新失败怎么办', '年付折算月均是什么意思', '梯子购买避坑问答'],
    searchIntent: '客户端与技术排障',
    parentHub: '/',
    internalLinkTargets: ['/guide/pre-purchase-checklist/', '/network/subscription-update-troubleshooting/', '/compare/annual-vs-monthly/', '/ai/chatgpt-connection-troubleshooting/'],
    differentiationAsset: '四大主题分类即时过滤问答库，每条回答直链对应深度研究与工具',
    evidenceSource: '全站核验台账与高频用户排障清单',
    updateSchedule: '持续按用户高频疑问扩充'
  }
];
