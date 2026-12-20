<script setup lang="ts">
import { computed } from 'vue';
import { getBrandBySlug } from '../data/brands';
import { getPlansByBrand } from '../data/plans';
import { handleGlassPointer, handleMagneticMove, resetMagneticMove } from '../motion/directives';

defineProps<{
  compact?: boolean;
}>();

const edgeBrand = computed(() => getBrandBySlug('edge-nova')!);
// 严格固定按 月付 -> 年付 -> 一次性 顺序读取，严禁自动改序
const edgePlans = computed(() => getPlansByBrand('edge-nova'));
</script>

<template>
  <section
    class="edgenova-card prism-glass-card prism-light-sweep prism-glass-reflection"
    :class="{ 'is-compact': compact }"
    aria-label="边缘节点商业重点推荐专区"
    @mousemove="handleGlassPointer"
  >
    <span class="prism-reflection-layer" aria-hidden="true" />

    <!-- 顶部商业属性清晰披露头栏 -->
    <div class="edgenova-top">
      <div class="edgenova-identity">
        <img
          :src="edgeBrand.logo"
          :alt="`${edgeBrand.name} 官方品牌标志`"
          width="48"
          height="48"
          class="edgenova-logo"
        />
        <div>
          <div class="edgenova-badges">
            <span class="prism-badge prism-badge--sponsored">重点推荐品牌 · 商业推广</span>
            <span class="prism-badge prism-badge--cyan">资料透明度 {{ edgeBrand.editorialGrade }} 级 ({{ edgeBrand.editorialScore }}分)</span>
          </div>
          <h3 class="edgenova-name">{{ edgeBrand.name }}</h3>
        </div>
      </div>
    </div>

    <!-- 核心双重点价格大字展示（醒目突出 ¥5.9/月 年付用券折算与 ¥15/月 限时体验月付） -->
    <div class="edgenova-price-showcase tabular-nums">
      <div class="price-box is-annual-equiv">
        <span class="price-kicker">最低折算价 · 45G 年付用券</span>
        <div class="price-figure is-accent">
          <span class="currency">¥</span>
          <span class="amount">5.9</span>
          <span class="unit">/月起</span>
        </div>
        <div class="price-plan-name">年付优惠套餐 · 45GB/月</div>
        <p class="price-note">
          <strong>口径说明</strong>：年付标价 ¥89/年，叠 8 折券 <code>xk808</code> 实付约 ¥71.2/年（<strong>折合月均约 ¥5.9/月</strong>，非真实月付套餐）。
        </p>
      </div>

      <div class="price-box is-monthly">
        <span class="price-kicker">真实月付 · 新手低门槛试错</span>
        <div class="price-figure">
          <span class="currency">¥</span>
          <span class="amount">15</span>
          <span class="unit">/月</span>
        </div>
        <div class="price-plan-name">限时体验月付</div>
        <p class="price-note">全线 IPLC 专线 · 1x 流量倍率 · 不限设备数，先用真实单月验证本地晚高峰体验。</p>
      </div>
    </div>

    <!-- 严格固定顺序：月付 -> 年付 -> 一次性套餐明细列表 -->
    <div v-if="!compact" class="edgenova-fixed-tiers">
      <div class="tiers-header">
        <span>固定周期套餐明细（严格按 月付 → 年付 → 一次性 顺序排列）</span>
        <span>优惠码核验：<code>xk808</code>（8 折，有效期与库存以结算页为准）</span>
      </div>
      <div class="tiers-grid tabular-nums">
        <div v-for="plan in edgePlans" :key="plan.id" class="tier-pill">
          <div class="tier-cycle">{{ plan.cycleLabel }}</div>
          <div class="tier-title">{{ plan.planName }}</div>
          <div class="tier-price">
            <template v-if="plan.cycle === 'annual'">
              原价 ¥{{ plan.listedPriceCny }}/年 · 券后约 ¥{{ plan.afterCouponTotalCny }}/年（折合月均约 ¥5.9）
            </template>
            <template v-else-if="plan.cycle === 'oneTime'">
              ¥{{ plan.listedPriceCny }} / {{ plan.oneTimeTrafficGb }}GB（一次性不按月清零）
            </template>
            <template v-else>
              标价 ¥{{ plan.listedPriceCny }}/月
              <span v-if="plan.afterCouponTotalCny && plan.afterCouponTotalCny < plan.listedPriceCny">
                （8折码后约 ¥{{ plan.afterCouponTotalCny }}/月）
              </span>
            </template>
          </div>
          <div class="tier-meta">{{ plan.trafficDisplay }} · {{ plan.multiplier }} 倍率</div>
        </div>
      </div>
    </div>

    <!-- 已核实优势与操作入口 -->
    <ul class="edgenova-pros">
      <li>全线 IPLC 专线传输，统一 1x 流量倍率且不限制同时在线客户端设备数量</li>
      <li>首次体验建议先选 ¥15 限时体验月付验证本地晚高峰表现，满意后再评估年付或 200GB 不限时包</li>
    </ul>

    <div class="edgenova-actions">
      <a
        :href="edgeBrand.registerUrl"
        target="_blank"
        rel="sponsored noopener noreferrer"
        class="prism-btn prism-btn--primary"
        @mousemove="handleMagneticMove"
        @mouseleave="resetMagneticMove"
      >
        <span>立即前往官方注册入口</span>
        <span aria-hidden="true">↗</span>
      </a>
      <a href="/reviews/edge-nova/" class="prism-btn prism-btn--ghost">
        查看边缘节点完整核验报告
      </a>
    </div>
  </section>
</template>

<style scoped>
.edgenova-card {
  padding: 26px;
  background: linear-gradient(
    155deg,
    rgba(255, 255, 255, 0.95) 0%,
    rgba(240, 245, 255, 0.92) 60%,
    rgba(215, 200, 255, 0.24) 100%
  );
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.edgenova-card.is-compact {
  padding: 22px;
  gap: 15px;
}

.edgenova-identity {
  display: flex;
  align-items: center;
  gap: 14px;
}

.edgenova-logo {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  object-fit: cover;
  box-shadow: 0 6px 16px rgba(32, 43, 60, 0.08);
  background: #FFFFFF;
}

.edgenova-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 4px;
}

.edgenova-name {
  margin: 0;
  font-size: 21px;
  font-weight: 800;
  color: var(--prism-ink-primary);
}

.edgenova-price-showcase {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.edgenova-card.is-compact .edgenova-price-showcase {
  grid-template-columns: 1fr;
}

.price-box {
  background: rgba(255, 255, 255, 0.88);
  border-radius: 18px;
  padding: 15px 16px;
  box-shadow: inset 0 1px 0 #FFFFFF, 0 4px 14px rgba(32, 43, 60, 0.04);
}

.price-box.is-annual-equiv {
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.96), rgba(195, 237, 230, 0.28));
}

.price-kicker {
  display: inline-block;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--prism-ink-muted);
  margin-bottom: 4px;
}

.price-figure {
  display: flex;
  align-items: baseline;
  gap: 2px;
  color: var(--prism-ink-primary);
  margin-bottom: 4px;
}

.price-figure.is-accent {
  color: var(--prism-accent-spectrum);
}

.price-figure .approx {
  font-size: 13px;
  font-weight: 700;
  margin-right: 2px;
}

.price-figure .currency {
  font-size: 18px;
  font-weight: 800;
}

.price-figure .amount {
  font-size: 34px;
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.02em;
}

.price-figure .unit {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--prism-ink-secondary);
}

.price-plan-name {
  font-size: 14px;
  font-weight: 700;
  color: var(--prism-ink-primary);
  margin-bottom: 5px;
}

.price-note {
  margin: 0;
  font-size: 12.2px;
  line-height: 1.55;
  color: var(--prism-ink-secondary);
}

.price-note code,
.tiers-header code {
  font-family: var(--prism-font-mono);
  background: rgba(68, 104, 242, 0.11);
  color: var(--prism-accent-spectrum);
  padding: 1px 5px;
  border-radius: 5px;
  font-weight: 700;
}

.edgenova-fixed-tiers {
  background: rgba(255, 255, 255, 0.72);
  border-radius: 18px;
  padding: 14px 16px;
}

.tiers-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
  color: var(--prism-ink-muted);
  margin-bottom: 10px;
}

.tiers-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.tier-pill {
  background: #FFFFFF;
  border-radius: 13px;
  padding: 11px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.tier-cycle {
  font-size: 11px;
  font-weight: 700;
  color: var(--prism-accent-spectrum);
}

.tier-title {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--prism-ink-primary);
}

.tier-price {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--prism-ink-secondary);
  line-height: 1.45;
}

.tier-meta {
  font-size: 11.5px;
  color: var(--prism-ink-muted);
}

.edgenova-pros {
  margin: 0;
  padding-left: 18px;
  font-size: 13px;
  line-height: 1.65;
  color: var(--prism-ink-secondary);
}

.edgenova-pros li {
  margin-bottom: 4px;
}

.edgenova-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: auto;
}

.edgenova-actions .prism-btn {
  flex: 1 1 190px;
}

@media (max-width: 960px) {
  .tiers-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .edgenova-card {
    padding: 18px;
  }
  .edgenova-price-showcase,
  .tiers-grid {
    grid-template-columns: 1fr;
  }
}
</style>
