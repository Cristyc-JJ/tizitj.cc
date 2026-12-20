import { BRANDS, type BrandRecord, type EditorialGrade } from './brands';
import { getPlansByBrand } from './plans';

export interface RankingCriterion {
  key: string;
  title: string;
  weight: number;
  rule: string;
}

export const RANKING_CRITERIA: RankingCriterion[] = [
  {
    key: 'planTransparency',
    title: '套餐与多周期价格公开度',
    weight: 30,
    rule: '考察月付、年付、一次性流量包的标价、重置周期及月流量配额是否清晰可查，是否存在混淆年付折算与真实月付的表述。'
  },
  {
    key: 'lineAndMultiplierClarity',
    title: '跨境线路架构与倍率透明度',
    weight: 25,
    rule: '考察是否明确披露 IPLC/IEPL/BGP 传输形态、是否公开 1x 或分级流量倍率规则，拒绝无证据的绝对速度承诺。'
  },
  {
    key: 'protocolAndClientSupport',
    title: '传输协议栈与客户端兼容性',
    weight: 25,
    rule: '考察对 Trojan、VLESS、Hysteria2、VMess、Shadowsocks 等协议及 Clash Verge Rev/Mihomo/sing-box/小火箭等官方客户端的通用订阅支持度。'
  },
  {
    key: 'policyAndRiskDisclosure',
    title: '退款边界与使用限制说明',
    weight: 20,
    rule: '考察是否明确说明无理由退款与否、设备并发限制、特殊地区宽带提示与优惠码适用前提。'
  }
];

export const GRADE_DEFINITIONS: Record<EditorialGrade, { label: string; range: string; meaning: string }> = {
  S: {
    label: 'S 级｜资料高度完整',
    range: '85–100 分',
    meaning: '多周期价格、流量额度、1x 倍率规则、线路架构与协议支持均公开可查，满足跨周期成本精确测算条件。'
  },
  A: {
    label: 'A 级｜核心参数清晰',
    range: '72–84 分',
    meaning: '主力套餐梯度与传输架构明确公开，个别细项（如分节点倍率或最大并发终端数）需登录面板二次确认。'
  },
  B: {
    label: 'B 级｜基础入口已核验',
    range: '60–71 分',
    meaning: '官方入口可达、起步月付价格与折扣码已核实，但完整流量档位表仅在注册后面板内动态呈现。'
  },
  未评级: {
    label: '未评级｜资料不足',
    range: '< 60 分',
    meaning: '关键计费或线路信息缺失，暂不纳入等级评定。'
  }
};

export interface RankingEntry {
  displayRank: number;
  brand: BrandRecord;
  primaryMonthlyText: string;
  annualOrSpecialText: string;
  cyclesAvailable: ('monthly' | 'annual' | 'oneTime')[];
}

export const RANKING_ENTRIES: RankingEntry[] = BRANDS.map((brand, idx) => {
  const plans = getPlansByBrand(brand.id);
  const cycles = Array.from(new Set(plans.map((p) => p.cycle)));
  const annual = plans.find((p) => p.cycle === 'annual');
  const oneTime = plans.find((p) => p.cycle === 'oneTime');

  let annualOrSpecialText = '以月付档为主（长周期见面板）';
  if (annual && oneTime) {
    annualOrSpecialText = `年付 ¥${annual.listedPriceCny}/年${annual.afterCouponTotalCny && annual.afterCouponTotalCny < annual.listedPriceCny ? `（券后约 ¥${annual.monthlyEquivalentCny.toFixed(1)}/月）` : ''} · 不限时 ¥${oneTime.listedPriceCny}/${oneTime.oneTimeTrafficGb}G`;
  } else if (annual) {
    annualOrSpecialText = `年付 ¥${annual.listedPriceCny}/年（折合月均约 ¥${annual.monthlyEquivalentCny.toFixed(1)}/月）`;
  } else if (oneTime) {
    annualOrSpecialText = `不限时包 ¥${oneTime.listedPriceCny}/${oneTime.oneTimeTrafficGb}GB`;
  }

  return {
    displayRank: idx + 1,
    brand,
    primaryMonthlyText: brand.startingMonthlyPriceLabel,
    annualOrSpecialText,
    cyclesAvailable: cycles
  };
});

export const RANKING_LAST_VERIFIED = '2026-12-20';
