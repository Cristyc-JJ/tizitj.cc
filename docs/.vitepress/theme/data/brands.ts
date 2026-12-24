import { EDGE_NOVA_DEFAULT_REGISTER_URL } from './edge-nova-links';

export type DataCompleteness = 'high' | 'medium' | 'basic';
export type EditorialGrade = 'S' | 'A' | 'B' | '未评级';

export interface BrandRecord {
  id: string;
  slug: string;
  displayOrder: number;
  name: string;
  logo: string;
  registerUrl: string;
  inviteCode: string;
  isFlagshipCommercial: boolean;
  commercialLabel?: string;
  editorialGrade: EditorialGrade;
  editorialScore: number;
  scoreBreakdown: {
    planTransparency: number; // /30
    lineAndMultiplierClarity: number; // /25
    protocolAndClientSupport: number; // /25
    policyAndRiskDisclosure: number; // /20
  };
  completeness: DataCompleteness;
  tagline: string;
  positioning: string;
  summary: string;
  operationNotes: string;
  startingMonthlyPriceLabel: string;
  lowestMonthlyEntryCny: number;
  hasAnnualPlan: boolean;
  hasOneTimePlan: boolean;
  lineCategory: 'IPLC 专线' | 'IEPL 专线' | 'BGP + 专线混合';
  lineType: string;
  nodeRegions: string[];
  trafficSummary: string;
  multiplierRule: string;
  protocols: string[];
  deviceLimit: string;
  supportedPlatforms: string[];
  compatibleClients: string[];
  refundPolicy: string;
  couponCode: string | null;
  couponCondition: string;
  couponValidityStatus: string;
  verifiedAt: string;
  confirmedPros: string[];
  confirmedLimits: string[];
  suitableScenarios: string[];
  unverifiedFields: string[];
}

export const BRANDS: BrandRecord[] = [
  {
    id: 'edge-nova',
    slug: 'edge-nova',
    displayOrder: 1,
    name: '边缘节点',
    logo: '/assets/brands/edge-nova.webp',
    registerUrl: EDGE_NOVA_DEFAULT_REGISTER_URL,
    inviteCode: 'WWiIvxL9',
    isFlagshipCommercial: true,
    commercialLabel: '商业重点推荐（唯一主推）',
    editorialGrade: 'S',
    editorialScore: 85,
    scoreBreakdown: {
      planTransparency: 24,
      lineAndMultiplierClarity: 24,
      protocolAndClientSupport: 21,
      policyAndRiskDisclosure: 16
    },
    completeness: 'high',
    tagline: '全线 IPLC 跨境专线 · 1x 透明倍率 · 月付/年付/不限时三周期覆盖',
    positioning: '主力多设备远程办公、高清流媒体与 AI 生产力工具综合型 IPLC 专线服务',
    summary:
      '边缘节点采用全线 IPLC 专线传输架构，公开资料标注全节点统一 1x 流量倍率且不限制同时在线设备数量。计费结构同时覆盖 ¥15/月限时体验月付、¥22/月常规标准月付（120GB/月）、45GB/月年付特惠档（年付原价 ¥89/年，叠加 8 折码 xk808 后实付约 ¥71.2/年，折合月均约 ¥5.9/月）以及 ¥168/200GB 一次性不限时流量包。',
    operationNotes:
      '官方注册入口（vip01 / vip02 / vip03.edgenovaaff.cc）为随机分流注册入口（线路检测与注册面板 SPA）。无公开免登录静态套餐 API，部分限时活动库存需登录结算页实时确认。',
    startingMonthlyPriceLabel: '¥15/月（限时体验月付）｜年付用券折算约 ¥5.9/月',
    lowestMonthlyEntryCny: 15,
    hasAnnualPlan: true,
    hasOneTimePlan: true,
    lineCategory: 'IPLC 专线',
    lineType: '全线 IPLC 跨境专线',
    nodeRegions: ['香港', '日本', '新加坡', '美国', '台湾及欧洲主流地区（完整清单以面板为准）'],
    trafficSummary: '年付特惠档 45GB/月；标准月付 120GB/月；不限时包 200GB（一次性）',
    multiplierRule: '1x 统一流量倍率（公开资料标注晚高峰不降速、不设隐性高倍率）',
    protocols: ['Trojan', 'V2Ray (VMess)', 'Shadowsocks'],
    deviceLimit: '不限同时在线设备数',
    supportedPlatforms: ['Windows', 'macOS', 'iOS', 'Android', 'Linux'],
    compatibleClients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'Stash', 'v2rayN', 'v2rayNG', 'Hiddify'],
    refundPolicy: '虚拟订阅服务未见公开无理由退款承诺，建议首次优先选用 ¥15 限时体验月付或标准月付验证本地宽带兼容性',
    couponCode: 'xk808',
    couponCondition: '公开核实为 8 折优惠码（例如 ¥89/年 45GB 档折后约 ¥71.2/年，月均折算约 ¥5.93/月；¥22 标准月付折后约 ¥17.6/月）',
    couponValidityStatus: '官方面板未公开静态截止时间戳，下单结算页输入实时校验为准',
    verifiedAt: '2026-12-20',
    confirmedPros: [
      '全线 IPLC 专线配合全节点 1x 倍率，标称流量与实际可消耗流量一致，便于成本核算。',
      '同时提供 ¥15 限时体验月付、45GB/月轻量年付（用券折合月均约 ¥5.9）与 200GB 一次性不限时流量包，兼顾主力与备用场景。',
      '不限同时在线设备数，多终端桌面与移动设备协同无需额外加购席位。'
    ],
    confirmedLimits: [
      '约 ¥5.9/月属于年付叠加 8 折券（实付约 ¥71.2/年）后的月均折算值，并非按月扣费套餐。',
      '不提供免费试用，且 ¥15 限时体验月付档的具体月流量配额与实时上架库存需登录后在商店页确认。',
      '访问 ChatGPT 等存在地区策略的 AI 平台时需手动避开香港节点，改选美/日/新节点。'
    ],
    suitableScenarios: [
      '需要多设备同时在线且重视晚高峰链路稳定性的远程办公与开发人群',
      '希望先用 ¥15 体验月付低成本验证，稳定后再转入轻量年付或一次性备用包的理性消费者'
    ],
    unverifiedFields: [
      '限时体验月付（¥15/月）当期精确流量 GB 配额与限购次数（需登录面板核实）',
      '优惠码 xk808 的精确失效日期与是否支持全部特殊活动档位叠加',
      '官方后台完整国家/城市节点精确实时数量及具体退款工单细则'
    ]
  },
  {
    id: 'jilianyun',
    slug: 'jilianyun',
    displayOrder: 2,
    name: '极连云',
    logo: '/assets/brands/jilianyun.webp',
    registerUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    inviteCode: 'Uc4Y2yl5',
    isFlagshipCommercial: false,
    editorialGrade: 'S',
    editorialScore: 88,
    scoreBreakdown: {
      planTransparency: 28,
      lineAndMultiplierClarity: 23,
      protocolAndClientSupport: 20,
      policyAndRiskDisclosure: 17
    },
    completeness: 'high',
    tagline: '全 IPLC 专线 + 多站 BGP 入口 · 100GB 至 1TB 完整流量阶梯',
    positioning: '面向中大流量与长期多设备共享用户的全梯度 IPLC 专线服务',
    summary:
      '极连云采用全 IPLC 专线结合多站 BGP 入口架构，公开套餐从 ¥18/月（100GB）一直覆盖至 ¥122/月（1.0TB），另设 ¥96/年（60GB/月）轻量年付体验档与 ¥399（600GB）一次性不限时大流量包。全系标注 1x 流量倍率与不限同时在线设备，但明确公示不接受退款服务。',
    operationNotes:
      '官方注册入口（vipmjj01.jlyvipaff.com）于 2026-12-20 探测返回 HTTP 200（线路检测 SPA）。套餐档位与退款边界在公开资料中披露较完整。',
    startingMonthlyPriceLabel: '¥18/月（100GB/月）',
    lowestMonthlyEntryCny: 18,
    hasAnnualPlan: true,
    hasOneTimePlan: true,
    lineCategory: 'IPLC 专线',
    lineType: '全 IPLC 专线 + 多站 BGP 入口中转',
    nodeRegions: ['香港', '日本', '新加坡', '美国等主流地区（以官方面板为准）'],
    trafficSummary: '月付 100GB / 200GB / 500GB / 1TB；年付体验 60GB/月；一次性 600GB 不限时',
    multiplierRule: '1x 统一流量倍率',
    protocols: ['Trojan', 'V2Ray (VMess)', 'Shadowsocks'],
    deviceLimit: '不限同时使用客户端数量',
    supportedPlatforms: ['Windows', 'macOS', 'iOS', 'Android'],
    compatibleClients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'Stash', 'v2rayN', 'v2rayNG'],
    refundPolicy: '明确公示不接受退款服务；公开资料特别提示福建、新疆等特殊网络环境用户下单前须谨慎评估',
    couponCode: 'JLY888',
    couponCondition: '专享优惠码 JLY888；另公开长周期阶梯为 1 年 8 折、2 年 7 折、3 年 6 折',
    couponValidityStatus: '具体实时折扣幅度与叠加规则以官网结算页为准',
    verifiedAt: '2026-12-20',
    confirmedPros: [
      '套餐档位跨度清晰完整，100GB（¥18）、200GB（¥32）、500GB（¥61）、1TB（¥122）单价递减合理。',
      '提供 600GB（¥399）大额一次性不限时流量包，适合高流量弹性需求或团队备用。',
      '明确公示不退款条款与特殊地区网络提醒，边界透明。'
    ],
    confirmedLimits: [
      '明确无退款机制且无免费试用，首次切勿直接购买多年付或 ¥399 大包。',
      '福建、新疆等局域策略较严地区连通性存在不确定性，必须先用 ¥18 基础月付验证。'
    ],
    suitableScenarios: [
      '每月固定消耗 200GB–1TB 流量的高清视频与多端重度办公用户',
      '需要大容量不限时按量包作为长期冗余备份的用户'
    ],
    unverifiedFields: [
      '优惠码 JLY888 当前周期精确折扣百分比及是否可与年付 8 折叠加',
      '各地区单个节点的实时带宽上限与原生 IP 覆盖比例'
    ]
  },
  {
    id: 'guangnianti',
    slug: 'guangnianti',
    displayOrder: 3,
    name: '光年梯',
    logo: '/assets/brands/guangnianti.webp',
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
    inviteCode: 'MGibKzrz',
    isFlagshipCommercial: false,
    editorialGrade: 'S',
    editorialScore: 88,
    scoreBreakdown: {
      planTransparency: 27,
      lineAndMultiplierClarity: 23,
      protocolAndClientSupport: 24,
      policyAndRiskDisclosure: 14
    },
    completeness: 'high',
    tagline: '全程 IPLC 物理专线 · 原生 VLESS / Trojan / Hysteria2 现代协议栈',
    positioning: '面向偏好现代传输协议（VLESS/Hysteria2）及可选独享专线的进阶用户',
    summary:
      '光年梯在协议层具有明显技术辨识度，原生提供 VLESS、Trojan 与 Hysteria2 协议，深度适配 Mihomo（Clash Meta）与 sing-box 内核。基础入门版 ¥18/月含 110GB 流量（支持 8 折码 GNT80 折后约 ¥14.4/月），另设 ¥89/年（50GB/月，每 30 天重置）限时年付档以及 ¥680/月（500GB）独享私人专线方案。',
    operationNotes:
      '官方注册入口（gnt001.gntvipaff.cc）于 2026-12-20 探测返回 HTTP 200（线路检测 SPA）。注意旧客户端（如停更的旧版 Clash for Windows）无法解析 Hysteria2/VLESS，需搭配现代客户端使用。',
    startingMonthlyPriceLabel: '¥18/月（110GB，8折码折后约 ¥14.4）',
    lowestMonthlyEntryCny: 18,
    hasAnnualPlan: true,
    hasOneTimePlan: false,
    lineCategory: 'IPLC 专线',
    lineType: '全程 IPLC 物理专线 + 可选独享私人专线',
    nodeRegions: ['香港', '日本', '新加坡', '美国等主流节点（以面板为准）'],
    trafficSummary: '月付 110GB / 220GB / 450GB / 900GB；限时年付 50GB/月；独享专线 500GB/月',
    multiplierRule: '1x 统一流量倍率',
    protocols: ['VLESS', 'Trojan', 'Hysteria2'],
    deviceLimit: '不限同时在线客户端数量',
    supportedPlatforms: ['Windows', 'macOS', 'iOS', 'Android', 'Linux'],
    compatibleClients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'sing-box', 'Hiddify', 'Shadowrocket', 'Stash', 'NekoBox'],
    refundPolicy: '明确标注不提供退款服务，建议首次以 ¥18 入门版月付实测客户端协议兼容性',
    couponCode: 'GNT80',
    couponCondition: '8 折优惠码（入门版 ¥18 折后约 ¥14.4/月），公开信息显示支持与 1/2/3 年长周期折扣核对叠加',
    couponValidityStatus: '是否长期有效及独享专线档是否适用需在官网结算页核验',
    verifiedAt: '2026-12-20',
    confirmedPros: [
      '原生支持 VLESS 与 Hysteria2 现代协议，在弱网或高延迟跨境场景下具备协议握手与拥塞控制优势。',
      '¥18/110GB 入门档叠加 GNT80 8 折码后单位流量成本低，且全节点 1x 倍率。',
      '罕见提供 ¥680/月独享私人专线升级选项，满足高隔离度业务需求。'
    ],
    confirmedLimits: [
      '暂不提供一次性不限时按量流量包。',
      '明确不支持退款；使用过时客户端内核会导致订阅导入后无可用节点。'
    ],
    suitableScenarios: [
      '熟悉 Clash Verge Rev（Mihomo）、sing-box、Hiddify 或新版小火箭的技术与进阶办公用户',
      '需要 110GB–900GB 物理专线或有独立固定出口预算的团队用户'
    ],
    unverifiedFields: [
      '优惠码 GNT80 对 ¥89 限时年付档与 ¥680 独享专线档的适用边界',
      '独享私人专线可选落地国家清单及开通交付时长'
    ]
  },
  {
    id: 'sujie',
    slug: 'sujie',
    displayOrder: 4,
    name: '速界',
    logo: '/assets/brands/sujie.webp',
    registerUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    inviteCode: 'HOJbbjuY',
    isFlagshipCommercial: false,
    editorialGrade: 'A',
    editorialScore: 82,
    scoreBreakdown: {
      planTransparency: 27,
      lineAndMultiplierClarity: 19,
      protocolAndClientSupport: 21,
      policyAndRiskDisclosure: 15
    },
    completeness: 'high',
    tagline: 'IEPL 企业级专线 · 月/季/半年/年四周期明码 · 主机与大流量友好',
    positioning: '面向跨服联机、PS/Xbox 主机加速及 150GB–1200GB 大流量用户的 IEPL 专线品牌',
    summary:
      '速界主打 IEPL 企业级专线低丢包传输，公开了极速版（150GB）、超速版（300GB）、光速版（600GB）与跃迁版（1200GB）在月付、季付、半年付、年付四个周期的完整阶梯价格表。支持桌面、移动终端与主机路由转发场景，不限制同时在线设备数。',
    operationNotes:
      '官方注册入口（wudaogang.speedworldaff.com）于 2026-12-20 探测返回 HTTP 200（“速界 线路检测” SPA）。常规极速版标价 ¥25/月，部分历史活动期存在 ¥15/月起步促销记录。',
    startingMonthlyPriceLabel: '¥25/月（150GB 常规档，活动期曾见 ¥15 起）',
    lowestMonthlyEntryCny: 25,
    hasAnnualPlan: true,
    hasOneTimePlan: false,
    lineCategory: 'IEPL 专线',
    lineType: 'IEPL 企业级内网专线',
    nodeRegions: ['香港', '日本', '新加坡', '韩国', '美国及欧洲主流地区（以面板为准）'],
    trafficSummary: '150GB / 300GB / 600GB / 1200GB 每月（覆盖月/季/半年/年四周期）',
    multiplierRule: '需登录官网节点列表核对各线路实时流量倍率标注',
    protocols: ['Trojan', 'V2Ray (VMess)'],
    deviceLimit: '不限同时在线设备数（兼容桌面、手机与路由器/主机加速）',
    supportedPlatforms: ['Windows', 'macOS', 'iOS', 'Android', 'Router / Console'],
    compatibleClients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN', 'Stash'],
    refundPolicy: '未见公开无理由退款承诺，建议先购单月极速版验证本地晚高峰丢包情况',
    couponCode: 'sujie888',
    couponCondition: '公开参考优惠码 sujie888（不同档位折后活动价曾见 ¥15/月起，以结算页实时计算为准）',
    couponValidityStatus: '活动折扣比例随档期变动，需在结算页实测验证',
    verifiedAt: '2026-12-20',
    confirmedPros: [
      '月付、季付、半年付、年付四个计费周期标价全部公开，例如 150GB 档 ¥25/月、¥71/季、¥135/半年、¥255/年，折算清晰。',
      '最高提供 1200GB/月跃迁版大流量套餐，且不限设备数，适合主机/路由器与多屏 4K 场景。'
    ],
    confirmedLimits: [
      '常规无券月付门槛为 ¥25/月，高于 ¥15 纯入门小流量包。',
      '未提供一次性不限时流量包，且具体节点流量倍率需进入后台节点页确认。'
    ],
    suitableScenarios: [
      '关注季度/半年灵活续费周期与 150GB–1200GB 明确大配额的用户',
      '需要路由器透明代理或主机跨服低丢包连接的进阶家庭用户'
    ],
    unverifiedFields: [
      '优惠码 sujie888 在常规非大促期的精确折扣率',
      '后台是否存在高于 1x 倍率的特殊精品或游戏专用节点'
    ]
  },
  {
    id: 'kuaili',
    slug: 'kuaili',
    displayOrder: 5,
    name: '快狸',
    logo: '/assets/brands/kuaili.webp',
    registerUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    inviteCode: '531W9eSU',
    isFlagshipCommercial: false,
    editorialGrade: 'A',
    editorialScore: 76,
    scoreBreakdown: {
      planTransparency: 23,
      lineAndMultiplierClarity: 18,
      protocolAndClientSupport: 20,
      policyAndRiskDisclosure: 15
    },
    completeness: 'medium',
    tagline: 'BGP 三网优化中转 + 专线备份 · ¥15/50GB 低门槛新手月付',
    positioning: '预算敏感型新手短周期试错与日常中高性价比月付订阅',
    summary:
      '快狸采用国内三网 BGP 优化中转配合跨境专线备份的混合架构，把真实无券月付门槛压低至 ¥15/月（月猩小包 50GB），并在中档位提供 ¥35/月（灵狸标准版 250GB）的高性价比梯度，全档位支持不限设备同时在线。',
    operationNotes:
      '官方注册入口（yj2081.kuailiaff.com）于 2026-12-20 探测返回 HTTP 200（“快狸 线路检测” SPA）。四档月付价格明确，长周期与按量包需登录后台商店页查看。',
    startingMonthlyPriceLabel: '¥15/月（50GB 月猩小包）',
    lowestMonthlyEntryCny: 15,
    hasAnnualPlan: false,
    hasOneTimePlan: false,
    lineCategory: 'BGP + 专线混合',
    lineType: 'BGP 三网优化中转 + 专线冗余备份',
    nodeRegions: ['美国', '日本', '新加坡', '香港等主流地区（以面板为准）'],
    trafficSummary: '月付 50GB（¥15）/ 100GB（¥22）/ 250GB（¥35）/ 500GB（¥95）',
    multiplierRule: '以官方面板节点实时倍率标注为准',
    protocols: ['V2Ray (VMess)', 'Shadowsocks'],
    deviceLimit: '不限同时在线设备数',
    supportedPlatforms: ['Windows', 'macOS', 'iOS', 'Android'],
    compatibleClients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN', 'v2rayNG'],
    refundPolicy: '无公开无理由退款条款，因 ¥15 月猩小包本身即为低成本试错档，建议先购单月验证',
    couponCode: 'kl888',
    couponCondition: '公开参考专享优惠码 kl888（适用档位与折扣幅度以结算页为准）',
    couponValidityStatus: '需登录官方商店结算页输入实测',
    verifiedAt: '2026-12-20',
    confirmedPros: [
      '无需强制年付即可享受 ¥15/月（50GB）真实月付低门槛，极大降低新手试错沉没成本。',
      '250GB/月灵狸标准版标价 ¥35/月，标称每 GB 约 ¥0.14，在中档月付区间性价比突出。'
    ],
    confirmedLimits: [
      '主干以 BGP 中转搭配专线备份为主，极端跨境高峰期的延迟上限与纯 IPLC 全专线存在定位差异。',
      '季付、年付及不限时流量包未见统一静态公开表，需进入后台商店核对。'
    ],
    suitableScenarios: [
      '首次接触梯子订阅、希望控制在 ¥15 预算内体验一个月的入门用户',
      '月均流量在 100GB–250GB 之间的日常网页检索、学习与轻度流媒体用户'
    ],
    unverifiedFields: [
      '后台是否常驻上架年付折扣档或一次性流量包',
      '专线备份节点与普通 BGP 节点之间是否存在差异化流量倍率'
    ]
  },
  {
    id: 'kexinyun',
    slug: 'kexinyun',
    displayOrder: 6,
    name: '可信云',
    logo: '/assets/brands/kexinyun.webp',
    registerUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    inviteCode: 'R2ekQaIx',
    isFlagshipCommercial: false,
    editorialGrade: 'A',
    editorialScore: 79,
    scoreBreakdown: {
      planTransparency: 25,
      lineAndMultiplierClarity: 18,
      protocolAndClientSupport: 22,
      policyAndRiskDisclosure: 14
    },
    completeness: 'high',
    tagline: '隐私安全导向 IEPL 专线 · VLESS / Trojan 协议 · ¥15 起步或 ¥96 年付',
    positioning: '注重无日志隐私策略、现代加密协议与亲民 IEPL 门槛的个人与开发者用户',
    summary:
      '可信云（Kosing）定位于隐私与加密优先的 IEPL 专线服务，传输层采用 VLESS 与 Trojan 协议并支持匿名支付方式。套餐从 ¥15/月（60GB 小流量包，支持 8 折码 kxy80 折后约 ¥12/月，或选 ¥96/年）覆盖至 ¥100/月（600GB 专业版）。',
    operationNotes:
      '官方注册入口（shadow_vps.kosingaff.com）于 2026-12-20 探测返回 HTTP 200（“可信云 线路检测” SPA）。',
    startingMonthlyPriceLabel: '¥15/月（60GB，8折码折后约 ¥12/月）',
    lowestMonthlyEntryCny: 15,
    hasAnnualPlan: true,
    hasOneTimePlan: false,
    lineCategory: 'IEPL 专线',
    lineType: 'IEPL 跨境内网专线',
    nodeRegions: ['美国', '日本', '新加坡', '香港等主流地区（以面板为准）'],
    trafficSummary: '60GB（¥15/月或 ¥96/年）/ 150GB（¥25/月）/ 300GB（¥50/月）/ 600GB（¥100/月）',
    multiplierRule: '需在官方面板节点列表确认各线路实时倍率',
    protocols: ['VLESS', 'Trojan'],
    deviceLimit: '支持全平台主流客户端（具体同时在线并发数以套餐详情页为准）',
    supportedPlatforms: ['Windows', 'macOS', 'iOS', 'Android'],
    compatibleClients: ['Clash Verge Rev', 'Mihomo', 'sing-box', 'Hiddify', 'Shadowrocket', 'v2rayN', 'NekoBox'],
    refundPolicy: '无公开无理由退款说明，建议从 ¥15 月付小流量包开始验证',
    couponCode: 'kxy80',
    couponCondition: '公开核实 8 折优惠码 kxy80（60GB 月付折后约 ¥12/月，注意核对是否适用 ¥96 特惠年付档）',
    couponValidityStatus: '结算页实时校验为准',
    verifiedAt: '2026-12-20',
    confirmedPros: [
      '全部采用 VLESS 与 Trojan 现代协议配合 IEPL 专线，兼顾传输效率与连接隐私。',
      '60GB 小流量包提供 ¥15/月与 ¥96/年（月均 ¥8）双选项，叠加 8 折码 kxy80 后入门成本极友好。'
    ],
    confirmedLimits: [
      '未公开明确的设备并发上限数字（如是否不限设备或限 3–5 台），多设备家庭共享前需登录核实。',
      '无一次性不限时流量包。'
    ],
    suitableScenarios: [
      '偏好 VLESS/Trojan 协议与隐私保护、月用量在 60GB–300GB 的个人开发者与办公用户'
    ],
    unverifiedFields: [
      '各档套餐精确同时在线 IP / 设备并发上限',
      '8 折码 kxy80 是否可叠加在 ¥96 轻量年付档之上'
    ]
  },
  {
    id: 'yunjiexian',
    slug: 'yunjiexian',
    displayOrder: 7,
    name: '云界线',
    logo: '/assets/brands/yunjiexian.webp',
    registerUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    inviteCode: 'XSJTV7XT',
    isFlagshipCommercial: false,
    editorialGrade: 'B',
    editorialScore: 68,
    scoreBreakdown: {
      planTransparency: 16,
      lineAndMultiplierClarity: 17,
      protocolAndClientSupport: 20,
      policyAndRiskDisclosure: 15
    },
    completeness: 'basic',
    tagline: 'IEPL 基础专线 · 7 折码 yjx888 折后约 ¥15.4/月起 · 轻量备用线优选',
    positioning: '面向日常轻量访问或“主力 + 备用”双订阅容灾结构的低成本 IEPL 专线',
    summary:
      '云界线提供基于 Shadowsocks 与 Trojan 协议的 IEPL 基础专线方案，通用订阅兼容性好。公开基础月付原价为 ¥22/月，叠加已核实 7 折优惠码 yjx888 后折合 ¥15.40/月起；具体各档流量 GB 配额由后台商店动态展示。',
    operationNotes:
      '官方注册入口（youxia01.yunjiexianaff.com）于 2026-12-20 探测返回 HTTP 200（线路检测 SPA）。因后台未暴露静态免登录套餐列表，精确月流量配额列为待面板复核项。',
    startingMonthlyPriceLabel: '¥22/月（7折码折后约 ¥15.4/月起）',
    lowestMonthlyEntryCny: 22,
    hasAnnualPlan: false,
    hasOneTimePlan: false,
    lineCategory: 'IEPL 专线',
    lineType: 'IEPL 基础跨境专线',
    nodeRegions: ['美国', '日本', '新加坡', '香港等主流地区（以面板为准）'],
    trafficSummary: '具体各档月流量 GB 数需登录官方商店实时查看',
    multiplierRule: '以官方面板标注为准',
    protocols: ['Shadowsocks', 'Trojan'],
    deviceLimit: '支持全平台通用客户端（并发细则以官网套餐说明为准）',
    supportedPlatforms: ['Windows', 'macOS', 'iOS', 'Android'],
    compatibleClients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'Stash', 'v2rayN', 'v2rayNG'],
    refundPolicy: '无公开退款承诺，务必坚持月付测试并先核清当期流量配额',
    couponCode: 'yjx888',
    couponCondition: '7 折优惠码（基础月付原价 ¥22 折后约 ¥15.40/月）',
    couponValidityStatus: '结算页输入实时核验为准',
    verifiedAt: '2026-12-20',
    confirmedPros: [
      '7 折优惠码 yjx888 折扣幅度较大，将 IEPL 专线实际月付门槛拉低至 ¥15.40 左右。',
      '采用成熟的 Shadowsocks / Trojan 协议，几乎所有主流代理客户端均可一键导入。'
    ],
    confirmedLimits: [
      '公开渠道未完整列出各档位精确流量 GB 数与长周期定价，信息透明度评为 B 级。'
    ],
    suitableScenarios: [
      '已有主力梯子、希望以 ¥15 左右月成本配置第二条不同入口 IEPL 备用线路的用户'
    ],
    unverifiedFields: [
      '¥22 基础月付档及更高档位对应的精确月度流量 GB 数',
      '设备并发限制细则及是否提供季付/年付/不限时档位'
    ]
  },
  {
    id: 'dalaoyun',
    slug: 'dalaoyun',
    displayOrder: 8,
    name: '大佬云',
    logo: '/assets/brands/dalaoyun.webp',
    registerUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    inviteCode: 'LqIwc3Nf',
    isFlagshipCommercial: false,
    editorialGrade: 'B',
    editorialScore: 69,
    scoreBreakdown: {
      planTransparency: 16,
      lineAndMultiplierClarity: 18,
      protocolAndClientSupport: 20,
      policyAndRiskDisclosure: 15
    },
    completeness: 'basic',
    tagline: '多线 IEPL 专线 + 多地 BGP · 节点覆盖广 · 家庭多终端共享友好',
    positioning: '面向多设备并发共享与多地区节点切换需求的混合专线服务',
    summary:
      '大佬云采用多地 BGP 接入配合多线 IEPL 跨境传输架构，公开资料显示其节点覆盖规模较广且支持多终端同时在线共享。起步月付原价 ¥23/月，使用 7 折优惠码 dly88 后折合约 ¥16.10/月起。',
    operationNotes:
      '官方注册入口（liu01.dalaoyunaff.com）于 2026-12-20 探测返回 HTTP 200（“大佬云线路检测” SPA）。部分不同线路节点可能存在差异化倍率，下单前需在面板确认。',
    startingMonthlyPriceLabel: '¥23/月（7折码折后约 ¥16.1/月起）',
    lowestMonthlyEntryCny: 23,
    hasAnnualPlan: false,
    hasOneTimePlan: false,
    lineCategory: 'IEPL 专线',
    lineType: '多线 IEPL 专线 + 多地 BGP 入口',
    nodeRegions: ['亚太（港/日/新/台）及欧美多国地区（完整列表以面板为准）'],
    trafficSummary: '具体各档月流量 GB 配额需登录官方商店实时核对',
    multiplierRule: '部分线路按节点等级区分倍率，具体以面板节点名称后缀标注为准',
    protocols: ['Shadowsocks', 'Trojan'],
    deviceLimit: '公开资料标注支持多终端家庭共享同时在线（上限细则以面板为准）',
    supportedPlatforms: ['Windows', 'macOS', 'iOS', 'Android'],
    compatibleClients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'Stash', 'v2rayN', 'v2rayNG'],
    refundPolicy: '无公开无理由退款承诺，建议先以折后 ¥16.1 单月套餐实测',
    couponCode: 'dly88',
    couponCondition: '7 折优惠码（基础月付原价 ¥23 折后约 ¥16.10/月）',
    couponValidityStatus: '结算页实时验证为准',
    verifiedAt: '2026-12-20',
    confirmedPros: [
      '多地 BGP 入口搭配多线 IEPL 架构，对电信、联通、移动不同宽带运营商的入口亲和度较均衡。',
      '支持多终端共享并可使用 7 折码 dly88 将起步成本控制在 ¥16.10/月。'
    ],
    confirmedLimits: [
      '精确流量档位表与高阶节点倍率细则未在免登录页面公开，需注册后进商店页核实。'
    ],
    suitableScenarios: [
      '家里同时有电脑、手机、平板多台终端需要共享订阅且需要多地区节点切换的用户'
    ],
    unverifiedFields: [
      '各档套餐精确月度流量 GB 配额及年付定价',
      '不同专线节点的具体倍率数值（如是否存在 1.5x/2x 节点）'
    ]
  },
  {
    id: 'huanqiuti',
    slug: 'huanqiuti',
    displayOrder: 9,
    name: '环球梯',
    logo: '/assets/brands/huanqiuti.webp',
    registerUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    inviteCode: '1T3PsUTF',
    isFlagshipCommercial: false,
    editorialGrade: 'B',
    editorialScore: 67,
    scoreBreakdown: {
      planTransparency: 16,
      lineAndMultiplierClarity: 17,
      protocolAndClientSupport: 19,
      policyAndRiskDisclosure: 15
    },
    completeness: 'basic',
    tagline: 'BGP 中转 + IEPL 专线混合 · 聚焦主流热门地区 · 轻办公易上手',
    positioning: '面向无冷门小众地区需求、以港/日/新/美轻办公浏览为主的入门用户',
    summary:
      '环球梯采用 BGP 中转结合 IEPL 专线混合方案，收敛冷门边缘节点、集中维护主流热门访问地区，简化新手选节点复杂度。月付原价 ¥22/月起，使用 7 折优惠码 HQ66 后折合约 ¥15.40/月起。',
    operationNotes:
      '官方注册入口（123pps01.huanqiutiaff.com）于 2026-12-20 探测返回 HTTP 200（“环球梯线路线路检测” SPA）。',
    startingMonthlyPriceLabel: '¥22/月（7折码折后约 ¥15.4/月起）',
    lowestMonthlyEntryCny: 22,
    hasAnnualPlan: false,
    hasOneTimePlan: false,
    lineCategory: 'BGP + 专线混合',
    lineType: 'BGP 三网中转 + IEPL 专线',
    nodeRegions: ['香港', '日本', '新加坡', '美国等主流热门地区（冷门小众国家覆盖较少）'],
    trafficSummary: '具体各档月流量 GB 配额以官网商店实时展示为准',
    multiplierRule: '以官方面板节点标注为准',
    protocols: ['Shadowsocks', 'Trojan'],
    deviceLimit: '支持主流桌面与移动客户端（并发限制以官网条款为准）',
    supportedPlatforms: ['Windows', 'macOS', 'iOS', 'Android'],
    compatibleClients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'v2rayNG'],
    refundPolicy: '无公开退款条款，首次建议单月起步验证',
    couponCode: 'HQ66',
    couponCondition: '7 折优惠码 HQ66（部分活动记录兼容小写 hq66，原价 ¥22 折后约 ¥15.40/月）',
    couponValidityStatus: '结算页实时输入核验为准',
    verifiedAt: '2026-12-20',
    confirmedPros: [
      '节点聚焦港/日/新/美高频地区，导入后列表清爽，适合轻办公与日常查阅资料。',
      '叠加 7 折码 HQ66 后 ¥15.40/月起即可体验 BGP + IEPL 混合线路。'
    ],
    confirmedLimits: [
      '冷门小众国家（如南美、中东、东欧等）覆盖较少，不适合跨区冷门业务测试。',
      '完整流量梯度表需登录面板后查看。'
    ],
    suitableScenarios: [
      '仅需访问主流海外网站、学术文献与日常 AI 问答的轻度办公人群'
    ],
    unverifiedFields: [
      '各档套餐精确月度流量 GB 数与长周期折扣表',
      '同时在线设备并发数上限'
    ]
  },
  {
    id: 'shandianshu',
    slug: 'shandianshu',
    displayOrder: 10,
    name: '闪电鼠',
    logo: '/assets/brands/shandianshu.webp',
    registerUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    inviteCode: 'EfJpujr9',
    isFlagshipCommercial: false,
    editorialGrade: 'B',
    editorialScore: 70,
    scoreBreakdown: {
      planTransparency: 16,
      lineAndMultiplierClarity: 19,
      protocolAndClientSupport: 20,
      policyAndRiskDisclosure: 15
    },
    completeness: 'basic',
    tagline: 'IEPL 双入口冗余专线架构 · 降低单入口波动中断 · 7 折码 sd88',
    positioning: '注重国内入口机房容灾切换与日常办公连续性的 IEPL 专线方案',
    summary:
      '闪电鼠的核心架构特征在于 IEPL 双入口专线冗余设计：当单一国内入口线路遇到临时检修或晚高峰局部拥塞时，可通过备用入口分担流量，减少整组订阅同时断连的概率。基础月付原价 ¥22/月起，使用 7 折码 sd88 后折合约 ¥15.40/月起。',
    operationNotes:
      '官方注册入口（eothvip01.shandianshuaff.com）于 2026-12-20 探测返回 HTTP 200（“闪电鼠线路检测” SPA）。',
    startingMonthlyPriceLabel: '¥22/月（7折码折后约 ¥15.4/月起）',
    lowestMonthlyEntryCny: 22,
    hasAnnualPlan: false,
    hasOneTimePlan: false,
    lineCategory: 'IEPL 专线',
    lineType: 'IEPL 双入口冗余专线',
    nodeRegions: ['香港', '日本', '新加坡', '美国等主流热门地区（以面板为准）'],
    trafficSummary: '具体各档月流量 GB 配额需登录官方商店实时确认',
    multiplierRule: '以官方面板节点标注为准',
    protocols: ['Shadowsocks', 'Trojan'],
    deviceLimit: '支持全平台主流客户端（并发数上限以官网说明为准）',
    supportedPlatforms: ['Windows', 'macOS', 'iOS', 'Android'],
    compatibleClients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN', 'v2rayNG'],
    refundPolicy: '无公开无理由退款承诺，建议先以单月测试双入口切换表现',
    couponCode: 'sd88',
    couponCondition: '7 折优惠码（基础月付原价 ¥22 折后约 ¥15.40/月）',
    couponValidityStatus: '结算页实时核验为准',
    verifiedAt: '2026-12-20',
    confirmedPros: [
      '采用 IEPL 双入口冗余拓扑，相比单入口小机场更能抵御单一机房维护造成的断流。',
      '叠加 7 折码 sd88 后 ¥15.40/月起，在具备双入口特性的专线服务中门槛亲民。'
    ],
    confirmedLimits: [
      '各档套餐精确流量 GB 配额与倍率明细未在免登录页静态公开。'
    ],
    suitableScenarios: [
      '对工作日连接连续性敏感、关注入口容灾能力的远程办公与高清观影用户'
    ],
    unverifiedFields: [
      '各档套餐精确月度流量 GB 配额与年付档位价格',
      '双入口节点在客户端订阅分组中的自动 fallback 策略配置细节'
    ]
  },
  {
    id: 'liulianyun',
    slug: 'liulianyun',
    displayOrder: 11,
    name: '榴莲云',
    logo: '/assets/brands/liulianyun.webp',
    registerUrl: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    inviteCode: 'cFwn3C3v',
    isFlagshipCommercial: false,
    editorialGrade: 'B',
    editorialScore: 66,
    scoreBreakdown: {
      planTransparency: 16,
      lineAndMultiplierClarity: 17,
      protocolAndClientSupport: 19,
      policyAndRiskDisclosure: 14
    },
    completeness: 'basic',
    tagline: 'IPLC / IEPL 组合专线 · 热门地区节点均衡 · 7 折码 ll88',
    positioning: '侧重多地区高清流媒体观看与日常浏览的组合专线服务',
    summary:
      '榴莲云采用 IPLC 与 IEPL 组合专线资源，在港、日、新、美等常用流媒体区域节点分布较均衡。月付原价 ¥24/月起，使用 7 折优惠码 ll88 后折合约 ¥16.80/月起。2026-12-20 核验其 HTTPS 注册入口可正常访问，同时历史记录曾出现过 HTTP 备用跳转，建议注册时使用独立邮箱与随机密码。',
    operationNotes:
      '官方注册入口（https://853vip01.liulianyunaff.com）于 2026-12-20 探测返回 HTTP 200（“榴莲云线路检测” SPA）；此前在部分跨网时段曾出现过 8s 超时波动，说明入口域名偶有线路切换。',
    startingMonthlyPriceLabel: '¥24/月（7折码折后约 ¥16.8/月起）',
    lowestMonthlyEntryCny: 24,
    hasAnnualPlan: false,
    hasOneTimePlan: false,
    lineCategory: 'IPLC 专线',
    lineType: 'IPLC / IEPL 组合跨境专线',
    nodeRegions: ['香港', '日本', '新加坡', '美国等主流流媒体地区（以面板为准）'],
    trafficSummary: '具体各档月流量 GB 配额需登录官方商店页查看',
    multiplierRule: '以官方面板节点标注为准',
    protocols: ['Shadowsocks', 'Trojan'],
    deviceLimit: '支持全平台通用客户端（并发数以面板套餐说明为准）',
    supportedPlatforms: ['Windows', 'macOS', 'iOS', 'Android'],
    compatibleClients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN', 'v2rayNG'],
    refundPolicy: '无公开无理由退款条款；安全建议：注册任何第三方面板均请使用独立随机密码',
    couponCode: 'll88',
    couponCondition: '7 折优惠码（原价 ¥24 折后约 ¥16.80/月）',
    couponValidityStatus: '结算页实时校验为准',
    verifiedAt: '2026-12-20',
    confirmedPros: [
      '结合 IPLC 与 IEPL 两类专线资源，主流观影地区节点分布均衡。',
      '使用 7 折码 ll88 后起步约 ¥16.80/月，兼容主流一键订阅客户端。'
    ],
    confirmedLimits: [
      '无券原价 ¥24/月略高于同档 ¥22 起步品牌；入口域名历史上偶有跨网连接波动。',
      '精确流量 GB 档位需注册登录后查看。'
    ],
    suitableScenarios: [
      '日常以日本、新加坡、美国高清流媒体播放与网页浏览为主的用户'
    ],
    unverifiedFields: [
      '各档套餐精确月度流量 GB 数及是否提供年付/一次性包',
      '各地区流媒体原生解锁策略与节点倍率明细'
    ]
  },
  {
    id: 'shenxing',
    slug: 'shenxing',
    displayOrder: 12,
    name: '神行加速',
    logo: '/assets/brands/shenxing.webp',
    registerUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    inviteCode: '5L345JjO',
    isFlagshipCommercial: false,
    editorialGrade: 'B',
    editorialScore: 68,
    scoreBreakdown: {
      planTransparency: 16,
      lineAndMultiplierClarity: 18,
      protocolAndClientSupport: 19,
      policyAndRiskDisclosure: 15
    },
    completeness: 'basic',
    tagline: 'IEPL 智能选路专线 · 蜂窝 5G 与 Wi-Fi 移动切换优化 · 7 折码 sx0077',
    positioning: '面向手机、平板高频移动联网及通勤多网络环境切换场景的 IEPL 专线',
    summary:
      '神行加速围绕移动端 4G/5G 蜂窝网络与室内 Wi-Fi 频繁切换的重连恢复体验做 IEPL 智能选路调优，全平台兼容 Shadowrocket、Stash、FlClash 与 v2rayNG。起步月付原价 ¥23/月，使用 7 折优惠码 sx0077 后折合约 ¥16.10/月起。',
    operationNotes:
      '官方注册入口（fugui0077.shenxingaff.com）于 2026-12-20 探测返回 HTTP 200（线路检测 SPA）。',
    startingMonthlyPriceLabel: '¥23/月（7折码折后约 ¥16.1/月起）',
    lowestMonthlyEntryCny: 23,
    hasAnnualPlan: false,
    hasOneTimePlan: false,
    lineCategory: 'IEPL 专线',
    lineType: 'IEPL 智能选路跨境专线',
    nodeRegions: ['香港', '日本', '新加坡', '美国等热门地区（冷门国家覆盖有限）'],
    trafficSummary: '具体各档月流量 GB 配额需登录官方商店页实时核实',
    multiplierRule: '以官方面板节点标注为准',
    protocols: ['Shadowsocks', 'Trojan'],
    deviceLimit: '支持手机、平板与桌面全平台（并发设备上限以套餐说明为准）',
    supportedPlatforms: ['iOS', 'Android', 'Windows', 'macOS'],
    compatibleClients: ['Shadowrocket', 'Stash', 'FlClash', 'v2rayNG', 'Hiddify', 'Clash Verge Rev', 'v2rayN'],
    refundPolicy: '无公开退款条款，建议首次购买单月验证本地移动运营商表现',
    couponCode: 'sx0077',
    couponCondition: '7 折优惠码（基础月付原价 ¥23 折后约 ¥16.10/月）',
    couponValidityStatus: '结算页实时核验为准',
    verifiedAt: '2026-12-20',
    confirmedPros: [
      '针对手机与平板在蜂窝数据与 Wi-Fi 切换时的漫游恢复做选路优化，移动端体验友好。',
      '叠加 7 折码 sx0077 后约 ¥16.10/月起，门槛适中。'
    ],
    confirmedLimits: [
      '冷门国家与小众地区节点较少；完整流量配额表需登录后台核对。'
    ],
    suitableScenarios: [
      '以 iPhone、Android 手机及 iPad 移动办公、通勤查阅资料与 AI 对话为主力场景的用户'
    ],
    unverifiedFields: [
      '各档套餐精确月度流量 GB 数与长周期定价',
      '同时在线设备并发数上限细则'
    ]
  }
];

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return BRANDS.find((b) => b.slug === slug);
}
