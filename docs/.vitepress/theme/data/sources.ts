import { EDGE_NOVA_DEFAULT_REGISTER_URL } from './edge-nova-links';

export interface SourceVerificationEvent {
  brandId: string;
  brandName: string;
  officialOrigin: string;
  registerUrl: string;
  httpStatus: string;
  detectedTitle: string;
  checkedAt: string;
  verificationMethod: string;
  publicFactsConfirmed: string;
  pendingPanelVerification: string;
}

export const SOURCE_VERIFICATIONS: SourceVerificationEvent[] = [
  {
    brandId: 'edge-nova',
    brandName: '边缘节点',
    officialOrigin: 'https://vip02.edgenovaaff.cc',
    registerUrl: EDGE_NOVA_DEFAULT_REGISTER_URL,
    httpStatus: 'HTTP 200 OK',
    detectedTitle: 'edgenova 线路检测',
    checkedAt: '2026-12-20',
    verificationMethod: '官方注册域名 HTTPS 连通探测 + 公开历史套餐档案交叉核对',
    publicFactsConfirmed: '全线 IPLC 专线、1x 倍率、不限设备、¥15 体验月付、¥22/120GB 标准月付、¥89/年（45GB/月，8折码 xk808 折合月均约 ¥5.9）及 ¥168/200GB 不限时包',
    pendingPanelVerification: '¥15 体验月付实时流量配额、优惠码 xk808 精确到期时间与当期库存状态'
  },
  {
    brandId: 'jilianyun',
    brandName: '极连云',
    officialOrigin: 'https://vipmjj01.jlyvipaff.com',
    registerUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    httpStatus: 'HTTP 200 OK',
    detectedTitle: '线路检测',
    checkedAt: '2026-12-20',
    verificationMethod: '官方注册域名 HTTPS 连通探测 + 公开套餐梯度交叉核对',
    publicFactsConfirmed: '100GB–1TB 四档月付（¥18–¥122）、¥96 年付体验、¥399/600GB 不限时包、1x 倍率、明确不退款政策',
    pendingPanelVerification: '优惠码 JLY888 当期精确折扣率与叠加细则'
  },
  {
    brandId: 'guangnianti',
    brandName: '光年梯',
    officialOrigin: 'https://gnt001.gntvipaff.cc',
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
    httpStatus: 'HTTP 200 OK',
    detectedTitle: '线路检测',
    checkedAt: '2026-12-20',
    verificationMethod: '官方注册域名 HTTPS 连通探测 + 协议与价格档案交叉核对',
    publicFactsConfirmed: '全程 IPLC 专线、VLESS/Trojan/Hysteria2 协议、110GB–900GB 月付、¥89 年付、¥680 独享专线、8 折码 GNT80、明确不退款',
    pendingPanelVerification: 'GNT80 在特惠年付与独享专线上的叠加边界'
  },
  {
    brandId: 'sujie',
    brandName: '速界',
    officialOrigin: 'https://wudaogang.speedworldaff.com',
    registerUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    httpStatus: 'HTTP 200 OK',
    detectedTitle: '速界 线路检测',
    checkedAt: '2026-12-20',
    verificationMethod: '官方注册域名 HTTPS 连通探测 + 四周期价格矩阵核对',
    publicFactsConfirmed: 'IEPL 企业级专线、150GB–1200GB 四档月/季/半年/年全周期标价、不限设备、优惠码 sujie888',
    pendingPanelVerification: '各节点实时流量倍率与活动期折扣幅度'
  },
  {
    brandId: 'kuaili',
    brandName: '快狸',
    officialOrigin: 'https://yj2081.kuailiaff.com',
    registerUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    httpStatus: 'HTTP 200 OK',
    detectedTitle: '快狸 线路检测',
    checkedAt: '2026-12-20',
    verificationMethod: '官方注册域名 HTTPS 连通探测 + 月付套餐梯度核对',
    publicFactsConfirmed: 'BGP 中转 + 专线备份、¥15/50GB 至 ¥95/500GB 四档月付、不限设备、优惠码 kl888',
    pendingPanelVerification: '后台年付/不限时档位及专线备份节点倍率'
  },
  {
    brandId: 'kexinyun',
    brandName: '可信云',
    officialOrigin: 'https://shadow_vps.kosingaff.com',
    registerUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    httpStatus: 'HTTP 200 OK',
    detectedTitle: '可信云 线路检测',
    checkedAt: '2026-12-20',
    verificationMethod: '官方注册域名 HTTPS 连通探测 + 协议与价格核对',
    publicFactsConfirmed: 'IEPL 专线、VLESS/Trojan 协议、¥15/60GB 月付、¥96 年付、8 折码 kxy80',
    pendingPanelVerification: '同时在线设备并发上限数字及分节点倍率'
  },
  {
    brandId: 'yunjiexian',
    brandName: '云界线',
    officialOrigin: 'https://youxia01.yunjiexianaff.com',
    registerUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    httpStatus: 'HTTP 200 OK',
    detectedTitle: '线路检测',
    checkedAt: '2026-12-20',
    verificationMethod: '官方注册域名 HTTPS 连通探测 + 起步价与折扣码核对',
    publicFactsConfirmed: 'IEPL 基础专线、原价 ¥22/月、7 折优惠码 yjx888（折后约 ¥15.40/月）',
    pendingPanelVerification: '各档套餐精确月度流量 GB 配额与并发设备数'
  },
  {
    brandId: 'dalaoyun',
    brandName: '大佬云',
    officialOrigin: 'https://liu01.dalaoyunaff.com',
    registerUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    httpStatus: 'HTTP 200 OK',
    detectedTitle: '大佬云线路检测',
    checkedAt: '2026-12-20',
    verificationMethod: '官方注册域名 HTTPS 连通探测 + 起步价与折扣码核对',
    publicFactsConfirmed: '多线 IEPL + 多地 BGP、原价 ¥23/月、7 折码 dly88（折后约 ¥16.10/月）、支持多终端共享',
    pendingPanelVerification: '各档精确月流量 GB 数与不同等级节点倍率表'
  },
  {
    brandId: 'huanqiuti',
    brandName: '环球梯',
    officialOrigin: 'https://123pps01.huanqiutiaff.com',
    registerUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    httpStatus: 'HTTP 200 OK',
    detectedTitle: '环球梯线路线路检测',
    checkedAt: '2026-12-20',
    verificationMethod: '官方注册域名 HTTPS 连通探测 + 起步价与折扣码核对',
    publicFactsConfirmed: 'BGP 中转 + IEPL 专线、原价 ¥22/月、7 折码 HQ66（折后约 ¥15.40/月）',
    pendingPanelVerification: '各档精确月流量 GB 配额与设备并发细则'
  },
  {
    brandId: 'shandianshu',
    brandName: '闪电鼠',
    officialOrigin: 'https://eothvip01.shandianshuaff.com',
    registerUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    httpStatus: 'HTTP 200 OK',
    detectedTitle: '闪电鼠线路检测',
    checkedAt: '2026-12-20',
    verificationMethod: '官方注册域名 HTTPS 连通探测 + 架构与折扣码核对',
    publicFactsConfirmed: 'IEPL 双入口冗余专线、原价 ¥22/月、7 折码 sd88（折后约 ¥15.40/月）',
    pendingPanelVerification: '各档精确月流量 GB 配额与长周期定价'
  },
  {
    brandId: 'liulianyun',
    brandName: '榴莲云',
    officialOrigin: 'https://853vip01.liulianyunaff.com',
    registerUrl: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    httpStatus: 'HTTP 200 OK（2026-12-19 曾出现过单次 8s 超时，2026-12-20 复测恢复 200）',
    detectedTitle: '榴莲云线路检测',
    checkedAt: '2026-12-20',
    verificationMethod: '官方注册域名双日连通复测 + 起步价与折扣码核对',
    publicFactsConfirmed: 'IPLC/IEPL 组合专线、原价 ¥24/月、7 折码 ll88（折后约 ¥16.80/月）',
    pendingPanelVerification: '各档精确月流量 GB 配额与流媒体原生节点明细'
  },
  {
    brandId: 'shenxing',
    brandName: '神行加速',
    officialOrigin: 'https://fugui0077.shenxingaff.com',
    registerUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    httpStatus: 'HTTP 200 OK',
    detectedTitle: '线路检测',
    checkedAt: '2026-12-20',
    verificationMethod: '官方注册域名 HTTPS 连通探测 + 移动端选路定位核对',
    publicFactsConfirmed: 'IEPL 智能选路专线、原价 ¥23/月、7 折码 sx0077（折后约 ¥16.10/月）',
    pendingPanelVerification: '各档精确月流量 GB 配额与并发终端上限'
  }
];

export const SITE_EDITORIAL_LOGS = [
  {
    date: '2026-12-20',
    version: 'V1.0.0',
    scope: '全站首次发布与 12 家品牌连通性核验',
    detail: '完成 12 家品牌官方注册入口 HTTPS 状态核验（全部返回 HTTP 200）、30 项官方客户端与 AI 工具图标溯源建档、套餐月均折算口径审查及 40 篇原创研究内容入库。'
  },
  {
    date: '2026-12-19',
    version: 'Pre-Audit',
    scope: '前期多源交叉核对',
    detail: '比对公开套餐档案，识别边缘节点限时年付标价历史批次差异（¥89/年 vs 早期参考记录 ¥98/年）与榴莲云单次探测超时现象，并在次日复测确认。'
  }
];
