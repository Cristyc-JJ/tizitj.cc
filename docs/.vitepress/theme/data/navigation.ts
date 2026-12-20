export interface NavSubItem {
  label: string;
  desc?: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  badge?: 'HOT' | 'NEW';
  children?: NavSubItem[];
}

export const PRIMARY_NAV: NavItem[] = [
  {
    label: '首页',
    href: '/'
  },
  {
    label: '梯子推荐',
    href: '/ranking/',
    badge: 'HOT',
    children: [
      { label: '综合推荐', desc: '12 家品牌横向总榜与多维筛选', href: '/ranking/' },
      { label: '好用梯子', desc: '新手一键导入与低学习门槛选型', href: '/guide/easy-to-use/' },
      { label: '稳定梯子', desc: '晚高峰抗抖动与多入口专线判断', href: '/guide/stability/' },
      { label: '高速梯子', desc: '4K 高吞吐与低延迟线路匹配', href: '/guide/speed/' },
      { label: '便宜梯子', desc: '¥15 月付体验档与百元内年付实算', href: '/guide/budget/' },
      { label: '性价比梯子', desc: '每 GB 有效成本与倍率核算', href: '/compare/value/' },
      { label: '机场推荐', desc: '专线订阅制机场与传统 VPN 形态对比', href: '/airport/' }
    ]
  },
  {
    label: '年度榜单',
    href: '/annual/2026/',
    children: [
      { label: '2026 年度梯子总结', desc: '截至 2026-12-20 品牌与线路实证复盘', href: '/annual/2026/' },
      { label: '2026 梯子推荐榜', desc: 'S/A/B 资料完整度分级与横向对照', href: '/ranking/' },
      { label: '2027 梯子推荐前瞻', desc: '跨年预算分配、现代协议与 AI 选线', href: '/annual/2027/' },
      { label: '年度价格观察', desc: '四大价格带分布与历史标价对比记录', href: '/compare/plans/#price-history' },
      { label: '年度品牌资料更新', desc: '12 家品牌连通探测与核验时间轴', href: '/reviews/#verification-timeline' }
    ]
  },
  {
    label: '2027 前瞻',
    href: '/annual/2027/',
    badge: 'NEW'
  },
  {
    label: '品牌评测',
    href: '/reviews/'
  },
  {
    label: '套餐对比',
    href: '/compare/plans/'
  },
  {
    label: '客户端',
    href: '/clients/'
  },
  {
    label: 'AI 工具',
    href: '/ai/'
  },
  {
    label: '知识百科',
    href: '/network/',
    children: [
      { label: '节点百科', desc: '节点数量误区、住宅/机房 IP 与地区延迟', href: '/network/node-count-myth/' },
      { label: '线路百科', desc: 'IEPL、IPLC 与 BGP 中转架构图解', href: '/network/iepl-iplc-bgp/' },
      { label: '协议知识', desc: '系统代理与 TUN 模式、带宽与吞吐原理', href: '/network/system-proxy-vs-tun/' },
      { label: '套餐流量', desc: '100GB 真实成本、倍率与重置规则拆解', href: '/compare/100gb-real-cost/' },
      { label: '网络排障', desc: '订阅更新失败、DNS 污染与晚高峰诊断', href: '/network/subscription-update-troubleshooting/' },
      { label: '购买避坑', desc: '低价套餐隐性条件与下单前核查清单', href: '/guide/pre-purchase-checklist/' }
    ]
  },
  {
    label: '问题库',
    href: '/faq/'
  }
];

export interface DocSidebarGroup {
  title: string;
  items: { label: string; href: string }[];
}

export const DOC_SIDEBARS: Record<string, DocSidebarGroup[]> = {
  clients: [
    {
      title: '官方客户端中心',
      items: [
        { label: '客户端与内核总览', href: '/clients/' },
        { label: 'Clash Verge Rev 安装与使用', href: '/clients/clash-verge-rev/' },
        { label: 'Shadowrocket 官方安装与订阅', href: '/clients/shadowrocket/' },
        { label: 'Stash 客户端功能与同步', href: '/clients/stash/' },
        { label: 'v2rayN 完整使用说明', href: '/clients/v2rayn/' },
        { label: 'Hiddify 全平台使用指南', href: '/clients/hiddify/' },
        { label: 'FlClash 与其他客户端区别', href: '/clients/flclash/' },
        { label: 'Android 客户端选型与兼容性', href: '/clients/android-compatibility/' }
      ]
    },
    {
      title: '底层代理内核解析',
      items: [
        { label: 'Mihomo 内核是什么', href: '/clients/mihomo/' },
        { label: 'sing-box 与客户端关系', href: '/clients/sing-box/' }
      ]
    },
    {
      title: '底层代理模式与排障',
      items: [
        { label: '系统代理与 TUN 模式区别', href: '/network/system-proxy-vs-tun/' },
        { label: '连接成功却打不开网页排查', href: '/network/connected-no-internet/' },
        { label: '手机能用电脑不能用排查', href: '/network/mobile-vs-desktop-troubleshoot/' },
        { label: '订阅更新失败原因与排查', href: '/network/subscription-update-troubleshooting/' },
        { label: '分流规则、DNS 与连接异常', href: '/network/rules-dns-troubleshooting/' }
      ]
    }
  ],
  network: [
    {
      title: '节点与跨境线路架构',
      items: [
        { label: '网络技术百科总览', href: '/network/' },
        { label: '节点数量多是否体验更好', href: '/network/node-count-myth/' },
        { label: 'IEPL、IPLC 与普通中转区别', href: '/network/iepl-iplc-bgp/' },
        { label: 'BGP 与普通中转区别', href: '/network/bgp-vs-relay/' },
        { label: '自动选择节点原理与避坑', href: '/network/auto-select-node-principle/' },
        { label: '住宅 IP 与机房 IP 实际区别', href: '/network/residential-vs-datacenter-ip/' },
        { label: '节点地区与访问体验关系', href: '/network/region-selection-experience/' }
      ]
    },
    {
      title: '性能指标与测试方法',
      items: [
        { label: '连接速度为什么不能只看带宽', href: '/network/bandwidth-vs-speed/' },
        { label: '晚高峰体验受哪些因素影响', href: '/network/peak-hour-factors/' },
        { label: '延迟、抖动、丢包与吞吐量', href: '/network/latency-jitter-loss/' },
        { label: '如何设计可重复的测试方案', href: '/network/reproducible-test-method/' }
      ]
    },
    {
      title: '代理机制与故障排查',
      items: [
        { label: '系统代理与 TUN 模式区别', href: '/network/system-proxy-vs-tun/' },
        { label: '连接成功却打不开网页', href: '/network/connected-no-internet/' },
        { label: '手机能用电脑不能用', href: '/network/mobile-vs-desktop-troubleshoot/' },
        { label: '订阅更新失败排查方法', href: '/network/subscription-update-troubleshooting/' },
        { label: '代理规则、DNS 与连接异常', href: '/network/rules-dns-troubleshooting/' }
      ]
    }
  ],
  ai: [
    {
      title: '官方 AI 工具与网络指南',
      items: [
        { label: '官方 AI 工具中心总览', href: '/ai/' },
        { label: '多种 AI 工具网络需求横向比较', href: '/ai/ai-tools-network-comparison/' },
        { label: '多个 AI 工具客户端配置管理', href: '/ai/multi-ai-client-config/' },
        { label: 'ChatGPT 连接异常排查思路', href: '/ai/chatgpt-connection-troubleshooting/' },
        { label: 'Gemini 与 AI Studio 官方要求', href: '/ai/gemini-ai-studio-requirements/' },
        { label: 'Claude 访问问题与账户条件', href: '/ai/claude-access-account-guide/' },
        { label: 'DeepSeek 访问与直连防绕路', href: '/ai/deepseek-network-guide/' }
      ]
    },
    {
      title: '进阶网络诊断',
      items: [
        { label: 'AI 连接正常但响应缓慢原因', href: '/ai/slow-response-diagnosis/' },
        { label: '浏览器与客户端网络配置差异', href: '/ai/browser-vs-client-network-config/' }
      ]
    }
  ],
  guide: [
    {
      title: '核心选购与场景专题',
      items: [
        { label: '梯子推荐完整选购指南', href: '/guide/complete-selection-guide/' },
        { label: '新手首次购买必读路线图', href: '/guide/beginner-first-buy/' },
        { label: '好用梯子与新手选择标准', href: '/guide/easy-to-use/' },
        { label: '稳定梯子与可靠性判断', href: '/guide/stability/' },
        { label: '高速梯子与线路选择方法', href: '/guide/speed/' },
        { label: '便宜梯子与预算分析', href: '/guide/budget/' },
        { label: '机场推荐与梯子形态区别', href: '/airport/' }
      ]
    },
    {
      title: '消费决策与避坑研究',
      items: [
        { label: '套餐价格横向总对比', href: '/compare/plans/' },
        { label: '性价比梯子与每 GB 成本', href: '/compare/value/' },
        { label: '优惠券与实付金额核算', href: '/compare/coupon-calculation-guide/' },
        { label: '同样 100GB 为何成本不同', href: '/compare/100gb-real-cost/' },
        { label: '年付优惠真比月付划算吗', href: '/compare/annual-vs-monthly/' },
        { label: '如何按真实月流量选套餐', href: '/compare/monthly-traffic-estimation/' },
        { label: '低价套餐容易忽略的条件', href: '/compare/low-price-traps/' },
        { label: '到期、续费与流量重置规则', href: '/compare/renewal-reset-rules/' },
        { label: '多设备用户需核实哪些规则', href: '/compare/multi-device-rules/' },
        { label: '如何判断推荐榜参考价值', href: '/guide/how-to-evaluate-rankings/' },
        { label: '购买前完整资料核查清单', href: '/guide/pre-purchase-checklist/' }
      ]
    }
  ]
};

export const FOOTER_COLUMNS = [
  {
    title: '核心推荐与榜单',
    links: [
      { label: '梯子推荐排行榜', href: '/ranking/' },
      { label: '2026 年度梯子总结', href: '/annual/2026/' },
      { label: '2027 梯子推荐前瞻', href: '/annual/2027/' },
      { label: '12 家品牌资料档案', href: '/reviews/' },
      { label: '套餐价格横向比较', href: '/compare/plans/' },
      { label: '机场推荐专题', href: '/airport/' }
    ]
  },
  {
    title: '按需求选购指南',
    links: [
      { label: '梯子推荐完整指南', href: '/guide/complete-selection-guide/' },
      { label: '好用梯子推荐', href: '/guide/easy-to-use/' },
      { label: '稳定梯子推荐', href: '/guide/stability/' },
      { label: '高速梯子推荐', href: '/guide/speed/' },
      { label: '便宜梯子推荐', href: '/guide/budget/' },
      { label: '性价比与成本计算器', href: '/compare/value/' }
    ]
  },
  {
    title: '客户端、AI 与百科',
    links: [
      { label: '官方客户端中心', href: '/clients/' },
      { label: 'Clash Verge Rev 教程', href: '/clients/clash-verge-rev/' },
      { label: 'Shadowrocket 教程', href: '/clients/shadowrocket/' },
      { label: '官方 AI 工具中心', href: '/ai/' },
      { label: '网络技术百科', href: '/network/' },
      { label: '常见问题库 (FAQ)', href: '/faq/' }
    ]
  },
  {
    title: '编辑标准与站务透明',
    links: [
      { label: '关于权威梯子推荐', href: '/about/' },
      { label: '评价方法与商业披露', href: '/about/#editorial-policy' },
      { label: '内容纠错与资料核验', href: '/about/#correction' },
      { label: 'RSS 订阅源', href: '/rss.xml' },
      { label: 'XML 站点地图', href: '/sitemap.xml' }
    ]
  }
];
