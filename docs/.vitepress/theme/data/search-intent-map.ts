export interface IntentCluster {
  id: string;
  badge: string;
  title: string;
  userQuestion: string;
  decisionMetric: string;
  primaryUrl: string;
  primaryLabel: string;
  supportingLinks: { label: string; url: string }[];
}

export const SEARCH_INTENT_CLUSTERS: IntentCluster[] = [
  {
    id: 'intent-beginner',
    badge: '新手零基础',
    title: '第一次买梯子，怕买错或不会配置',
    userQuestion: '预算 15–20 元先试一个月，哪家订阅导入最省心？该下载哪个正版客户端？',
    decisionMetric: '真实月付门槛 + 通用一键订阅 + 官方客户端直达',
    primaryUrl: '/guide/easy-to-use/',
    primaryLabel: '好用梯子与新手标准',
    supportingLinks: [
      { label: '购买前 3 分钟核查清单', url: '/guide/pre-purchase-checklist/' },
      { label: 'Clash Verge Rev 官方教程', url: '/clients/clash-verge-rev/' },
      { label: 'Shadowrocket 官方指南', url: '/clients/shadowrocket/' }
    ]
  },
  {
    id: 'intent-budget',
    badge: '预算与性价比',
    title: '想找便宜高性价比套餐，不想踩年付或倍率坑',
    userQuestion: '宣传“月均几元”到底要一次付多少？同样 100GB 为什么有的很快扣光？',
    decisionMetric: '年付回本月数 + 1x 真实流量倍率 + 每 GB 折算成本',
    primaryUrl: '/compare/value/',
    primaryLabel: '性价比与成本计算器',
    supportingLinks: [
      { label: '便宜梯子与低预算分析', url: '/guide/budget/' },
      { label: '年付优惠真比月付划算吗', url: '/compare/annual-vs-monthly/' },
      { label: '低价套餐隐性条件排查', url: '/compare/low-price-traps/' }
    ]
  },
  {
    id: 'intent-stability',
    badge: '晚高峰稳定与高速',
    title: '远程办公会议、4K 观影需要晚高峰不掉链子',
    userQuestion: 'IPLC、IEPL 与普通中转有什么区别？双入口冗余怎么降低断连概率？',
    decisionMetric: '跨境专线架构 + 入口冗余 + 晚高峰低抖动',
    primaryUrl: '/guide/stability/',
    primaryLabel: '稳定梯子判断方法',
    supportingLinks: [
      { label: '高速梯子与线路选择', url: '/guide/speed/' },
      { label: 'IEPL / IPLC / BGP 区别图解', url: '/network/iepl-iplc-bgp/' },
      { label: '晚高峰体验影响因素拆解', url: '/network/peak-hour-factors/' }
    ]
  },
  {
    id: 'intent-annual',
    badge: '跨年复盘与规划',
    title: '对比 2026 年度表现，规划 2027 全年主力+备用组合',
    userQuestion: '2026 年主流专线价格集中在什么区间？2027 年升级新协议要注意什么？',
    decisionMetric: '年度实证价格带 + 主备双订阅容灾预算分配',
    primaryUrl: '/annual/2027/',
    primaryLabel: '2027 梯子推荐前瞻',
    supportingLinks: [
      { label: '2026 年度梯子总结', url: '/annual/2026/' },
      { label: '12 家品牌套餐全量对比', url: '/compare/plans/' },
      { label: '多设备并发规则核实', url: '/compare/multi-device-rules/' }
    ]
  },
  {
    id: 'intent-ai',
    badge: 'AI 生产力专线',
    title: '连上梯子却打不开 ChatGPT / Claude / Gemini 或响应极慢',
    userQuestion: '为什么香港节点会被拦截？为什么浏览器能开 Google AI Studio 但命令行调不通？',
    decisionMetric: '支持地区节点锁定 + 域名精准分流 + 系统代理/TUN 协同',
    primaryUrl: '/ai/',
    primaryLabel: '官方 AI 工具网络中心',
    supportingLinks: [
      { label: 'ChatGPT 连接异常排查', url: '/ai/chatgpt-connection-troubleshooting/' },
      { label: 'Claude 访问与固定节点建议', url: '/ai/claude-access-account-guide/' },
      { label: '系统代理与 TUN 模式区别', url: '/network/system-proxy-vs-tun/' }
    ]
  },
  {
    id: 'intent-concept',
    badge: '形态辨析',
    title: '分不清“梯子”“专线机场”与“传统商业 VPN”的区别',
    userQuestion: '为什么推荐榜里大多需要配合 Clash 或小火箭导入订阅？它和一体式 VPN 谁适合我？',
    decisionMetric: '规则分流精度 vs 开箱一体客户端 vs 跨境协议特征',
    primaryUrl: '/airport/',
    primaryLabel: '机场推荐与梯子形态区别',
    supportingLinks: [
      { label: '梯子推荐完整指南', url: '/guide/complete-selection-guide/' },
      { label: '2026—2027 梯子推荐排行榜', url: '/ranking/' },
      { label: '12 家品牌独立档案库', url: '/reviews/' }
    ]
  }
];
