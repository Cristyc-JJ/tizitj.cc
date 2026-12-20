export interface PriceObservationRecord {
  recordedDate: string;
  brandName: string;
  brandSlug: string;
  planCategory: string;
  observedPrice: string;
  effectiveEquivalent: string;
  observationNote: string;
  sourceBasis: string;
}

/**
 * 真实可追溯的公开价格观察记录（截至 2026-12-20）
 * 严格声明：仅记录公开资料与多期交叉核对中实际观察到的定价样本，不伪造未记录月份的历史曲线
 */
export const PRICE_HISTORY_RECORDS: PriceObservationRecord[] = [
  {
    recordedDate: '2026-12-05',
    brandName: '边缘节点',
    brandSlug: 'edge-nova',
    planCategory: '45GB/月 限时年付 & 不限时包（第三方早期收录快照）',
    observedPrice: '限时年付 ¥98/年；不限时 100GB ¥100',
    effectiveEquivalent: '8 折码 xk808 后年付约 ¥78.4/年（月均约 ¥6.53）',
    observationNote: '早期第三方公开参考页记录的年付与百元不限时包批次参数。',
    sourceBasis: '公开历史评测快照交叉核对（2026-12-05）'
  },
  {
    recordedDate: '2026-12-06 ~ 2026-12-20',
    brandName: '边缘节点',
    brandSlug: 'edge-nova',
    planCategory: '限时体验月付 / 45GB 年付特惠 / 200GB 不限时包',
    observedPrice: '体验月付 ¥15/月；标准月付 ¥22/月(120GB)；年付标价 ¥89/年(45GB/月)；不限时 200GB ¥168',
    effectiveEquivalent: '年付叠加 8 折码 xk808 后约 ¥71.2/年（折合月均约 ¥5.93/月）',
    observationNote: '年末核验周期内观察到的主推套餐组合，年付标价调整至 ¥89/年，一次性流量包扩展为 200GB 档。',
    sourceBasis: '多源公开档案核验与 2026-12-20 官方入口连通复核'
  },
  {
    recordedDate: '2026-12',
    brandName: '光年梯 / 可信云 / 极连云',
    brandSlug: 'guangnianti',
    planCategory: '百元内轻量年付专线档位带',
    observedPrice: '光年梯 ¥89/年(50GB/月)；可信云 ¥96/年(60GB/月)；极连云 ¥96/年(60GB/月)',
    effectiveEquivalent: '未叠券月均约 ¥7.42 – ¥8.00 / 月',
    observationNote: '2026 年末多家 IPLC/IEPL 专线品牌不约而同将 45GB–60GB 轻量年付档定价锚定在 ¥89–¥96 区间。',
    sourceBasis: '2026 年 12 月公开套餐参数横向汇总'
  },
  {
    recordedDate: '2026-12',
    brandName: '快狸 / 可信云 / 边缘节点',
    brandSlug: 'kuaili',
    planCategory: '真实单月低门槛体验档位带',
    observedPrice: '快狸 ¥15/月(50GB)；可信云 ¥15/月(60GB，8折后 ¥12)；边缘节点体验月付 ¥15/月',
    effectiveEquivalent: '真实按月支付 ¥12 – ¥15 / 月（无需绑定全年）',
    observationNote: '¥15/月已成为 2026 年底主流服务商提供给新手的短周期单月试错标准锚点。',
    sourceBasis: '2026 年 12 月公开套餐参数横向汇总'
  },
  {
    recordedDate: '2026-12',
    brandName: '云界线 / 大佬云 / 环球梯 / 闪电鼠 / 榴莲云 / 神行加速',
    brandSlug: 'yunjiexian',
    planCategory: '常规原价 ¥22–¥24 搭配常驻 7 折优惠码定价结构',
    observedPrice: '标价 ¥22 – ¥24 / 月，常驻 7 折码（yjx888 / dly88 / HQ66 / sd88 / ll88 / sx0077）',
    effectiveEquivalent: '用券折后月付集中在 ¥15.40 – ¥16.80 / 月',
    observationNote: '半数收录品牌采用“22–24 元标价 + 7 折码”的定价范式，若用户结算忘记输入优惠码将多支出约 42.8% 成本。',
    sourceBasis: '2026 年 12 月公开优惠码与标价对比统计'
  }
];

export const PRICE_BAND_SUMMARY_2026 = [
  { band: '轻量年付折算带', range: '约 ¥5.9 – ¥8.0 / 月（年付总价 ¥71.2 – ¥96）', traffic: '45GB – 60GB / 月', caveat: '需一次性支付全年费用且多数不支持退款，仅建议在单月实测满意后选购。' },
  { band: '入门单月试错带', range: '¥12.0 – ¥16.8 / 月（含真实月付与 7/8 折券后月付）', traffic: '50GB – 110GB / 月', caveat: '沉没成本最低，是新用户首次测试本地宽带晚高峰表现的首选预算区间。' },
  { band: '主力标准月付带', range: '¥17.6 – ¥35.0 / 月', traffic: '120GB – 250GB / 月', caveat: '覆盖绝大多数日常远程办公、AI 高频对话与 1080P/4K 流媒体需求。' },
  { band: '重度大流量与按量包', range: '¥50 – ¥200 / 月 或 ¥168 – ¥399 一次性', traffic: '300GB – 1200GB/月 或 200GB–600GB 不限时', caveat: '适合多设备家庭共享、大文件同步或低频长期备用。' }
];
