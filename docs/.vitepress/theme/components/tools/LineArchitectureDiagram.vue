<script setup lang="ts">
import { computed, ref } from 'vue';

type ArchKey = 'direct' | 'bgp' | 'iepl' | 'iplc';

interface ArchSpec {
  key: ArchKey;
  name: string;
  hops: [string, string, string, string];
  borderCrossing: string;
  peakStability: string;
  costTier: string;
  bottleneck: string;
  representativeBrands: string;
}

const ARCH_SPECS: ArchSpec[] = [
  {
    key: 'direct',
    name: '普通公网直连',
    hops: ['用户本地宽带', '运营商国际公网出口', '跨境海底公网拥塞段', '海外落地机房'],
    borderCrossing: '直接经过公网国际出口（受晚高峰拥塞与策略干扰最明显）',
    peakStability: '波动大，20:00–23:00 易出现高丢包与协议阻断',
    costTier: '极低成本（常见于几元廉价机场或自建单机）',
    bottleneck: '三大运营商公网国际出口队列拥塞与 QoS 丢包',
    representativeBrands: '本站核心 12 家档案均已淘汰纯公网直连架构'
  },
  {
    key: 'bgp',
    name: 'BGP 三网优化中转',
    hops: ['用户本地宽带', '国内三网 BGP 汇聚机房', '优化跨境传输链路', '海外目标落地节点'],
    borderCrossing: '先通过国内多线 BGP 机房就近接入，再统一转发至境外落地',
    peakStability: '显著改善跨运营商绕路，常规时段流畅，极端时期依赖专线备份',
    costTier: '亲民入门级（典型月付 ¥15 左右）',
    bottleneck: '国内中转机房共享出口带宽上限',
    representativeBrands: '快狸（BGP 三网中转 + 专线备份）、环球梯（BGP + IEPL 混合）'
  },
  {
    key: 'iepl',
    name: 'IEPL 以太网内网专线',
    hops: ['用户本地宽带', '国内深圳/上海入口机房', 'IEPL 二层以太网跨境内网', '香港/海外交换中心落地'],
    borderCrossing: '点对点二层内网跨境通道，绕开公网国际出口拥塞点',
    peakStability: '晚高峰延迟抖动小、丢包率低，适合远程会议、AI 长连接与主机游戏',
    costTier: '主流均衡级（折后约 ¥15.4–¥25/月）',
    bottleneck: '单一国内入口机房维护风险（可通过双入口冗余化解）',
    representativeBrands: '速界、可信云、闪电鼠（双入口冗余）、大佬云、云界线、神行加速'
  },
  {
    key: 'iplc',
    name: 'IPLC 物理专线架构',
    hops: ['用户本地宽带', '国内多线 BGP 接入点', 'IPLC 点对点专用跨境电路', '全球多地区原生/机房落地'],
    borderCrossing: '物理隔离或准物理级跨境电路直通香港/深港核心节点后再分发全球',
    peakStability: '跨境段延迟恒定、抗晚高峰拥塞能力强，适合长期主力办公与 4K 流媒体',
    costTier: '中高端主力级（¥15 体验档 / ¥18–¥22 标准月付 / 轻量年付）',
    bottleneck: '上游专线带宽采购成本高，需甄别是否为真实 1x 倍率',
    representativeBrands: '边缘节点（全线 IPLC 1x）、极连云（全 IPLC + BGP）、光年梯（全程 IPLC + 独享选项）'
  }
];

const currentKey = ref<ArchKey>('iplc');
const current = computed(() => ARCH_SPECS.find((a) => a.key === currentKey.value)!);
</script>

<template>
  <section class="arch-diagram prism-glass-card prism-light-sweep" aria-label="线路类型对比图解">
    <div class="arch-top">
      <div>
        <span class="prism-badge prism-badge--violet">原创工具七 · 跨境拓扑可视化</span>
        <h3>公网直连 / BGP 中转 / IEPL / IPLC 线路架构对比图解</h3>
      </div>
      <div class="arch-tabs">
        <button
          v-for="item in ARCH_SPECS"
          :key="item.key"
          type="button"
          :class="{ 'is-active': currentKey === item.key }"
          @click="currentKey = item.key"
        >
          {{ item.name }}
        </button>
      </div>
    </div>

    <!-- 动态四跳拓扑流向 SVG / 节点链 -->
    <div class="hop-track">
      <div v-for="(hop, idx) in current.hops" :key="hop" class="hop-node">
        <span class="hop-step tabular-nums">STAGE 0{{ idx + 1 }}</span>
        <strong>{{ hop }}</strong>
        <span v-if="idx < 3" class="hop-arrow" aria-hidden="true">→</span>
      </div>
    </div>

    <div class="arch-details">
      <div class="detail-cell">
        <span>跨境传输机制</span>
        <p>{{ current.borderCrossing }}</p>
      </div>
      <div class="detail-cell">
        <span>晚高峰（20:00–23:00）特征</span>
        <p>{{ current.peakStability }}</p>
      </div>
      <div class="detail-cell">
        <span>潜在链路瓶颈点</span>
        <p>{{ current.bottleneck }}</p>
      </div>
      <div class="detail-cell">
        <span>典型价格带与对应品牌样本</span>
        <p>{{ current.costTier }} · {{ current.representativeBrands }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.arch-diagram {
  padding: 24px 26px;
  margin: 24px 0;
}

.arch-top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 20px;
}

.arch-top h3 {
  margin: 8px 0 0;
  font-size: 19px;
}

.arch-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.arch-tabs button {
  border: none;
  background: var(--prism-bg-aurora);
  color: var(--prism-ink-secondary);
  padding: 7px 14px;
  border-radius: 99px;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.arch-tabs button.is-active {
  background: var(--prism-accent-spectrum);
  color: #FFFFFF;
}

.hop-track {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 18px;
}

.hop-node {
  position: relative;
  background: linear-gradient(145deg, #FFFFFF, rgba(228, 235, 244, 0.55));
  border-radius: 16px;
  padding: 15px 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.hop-step {
  font-size: 11px;
  font-weight: 800;
  color: var(--prism-accent-spectrum);
  letter-spacing: 0.04em;
}

.hop-node strong {
  font-size: 14px;
  color: var(--prism-ink-primary);
}

.hop-arrow {
  position: absolute;
  right: -10px;
  top: 50%;
  transform: translateY(-50%);
  font-weight: 800;
  color: var(--prism-accent-spectrum);
  z-index: 2;
}

.arch-details {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.detail-cell {
  background: #FFFFFF;
  border-radius: 14px;
  padding: 13px 16px;
}

.detail-cell span {
  display: block;
  font-size: 12px;
  font-weight: 700;
  color: var(--prism-ink-muted);
  margin-bottom: 4px;
}

.detail-cell p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--prism-ink-secondary);
}

@media (max-width: 860px) {
  .hop-track,
  .arch-details {
    grid-template-columns: 1fr;
  }
  .hop-arrow {
    display: none;
  }
}
</style>
