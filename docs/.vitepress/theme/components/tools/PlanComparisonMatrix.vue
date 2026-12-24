<script setup lang="ts">
import { computed, ref } from 'vue';
import { getBrandBySlug } from '../../data/brands';
import { EDGE_NOVA_DEFAULT_REGISTER_URL } from '../../data/edge-nova-links';
import { CYCLE_LABELS, FIXED_CYCLE_ORDER, PLANS, type PlanCycle } from '../../data/plans';

const props = defineProps<{
  limit?: number;
}>();

const activeCycle = ref<'all' | PlanCycle>('all');
const only1x = ref(false);

const enrichedPlans = computed(() => {
  return PLANS.map((p) => {
    const brand = getBrandBySlug(p.brandSlug);
    return {
      ...p,
      logo: brand?.logo || '/assets/brands/edge-nova.webp',
      tagline: brand?.tagline || p.lineType,
      isFlagship: Boolean(brand?.isFlagshipCommercial)
    };
  });
});

const visiblePlans = computed(() => {
  // PLANS 本身已严格按 月付 -> 年付 -> 一次性 固定排序
  let list = enrichedPlans.value.filter((p) => {
    if (activeCycle.value !== 'all' && p.cycle !== activeCycle.value) return false;
    if (only1x.value && p.multiplier !== '1x') return false;
    return true;
  });
  if (props.limit && props.limit > 0) {
    list = list.slice(0, props.limit);
  }
  return list;
});
</script>

<template>
  <section class="plan-matrix prism-crystal-panel" aria-label="梯子套餐横向比较表">
    <!-- 顶部边缘节点主推速览条（醒目展示 5.9/月 45G 年付用券折算 & 15元/月限时体验月付） -->
    <div class="matrix-spotlight">
      <div class="spot-left">
        <img src="/assets/brands/edge-nova.webp" alt="边缘节点标志" width="38" height="38" class="spot-logo" />
        <div>
          <div class="spot-title-row">
            <strong>边缘节点</strong>
            <span class="spot-tag">商业重点推荐</span>
          </div>
          <p class="spot-desc">
            全线 IPLC 专线 · 1x 流量倍率 · 不限设备 ·
            <strong class="spot-price-em">¥5.9/月起（45G 年付用券 xk808 折算）</strong>
            · 另有 <strong>¥15/月 限时体验月付</strong>
          </p>
        </div>
      </div>
      <div class="spot-actions">
        <a href="/reviews/edge-nova/" class="link-detail">完整报告</a>
        <a
          :href="EDGE_NOVA_DEFAULT_REGISTER_URL"
          target="_blank"
          rel="sponsored noopener noreferrer"
          class="link-go"
        >
          立即前往官网 ↗
        </a>
      </div>
    </div>

    <div class="matrix-bar">
      <div class="cycle-tabs" role="tablist" aria-label="按计费周期筛选">
        <button
          type="button"
          :class="{ 'is-active': activeCycle === 'all' }"
          @click="activeCycle = 'all'"
        >
          全部周期（月付 → 年付 → 一次性）
        </button>
        <button
          v-for="c in FIXED_CYCLE_ORDER"
          :key="c"
          type="button"
          :class="{ 'is-active': activeCycle === c }"
          @click="activeCycle = c"
        >
          {{ CYCLE_LABELS[c] }}
        </button>
      </div>

      <label class="only1x-check">
        <input v-model="only1x" type="checkbox" />
        <span>仅看已明确公开 1x 倍率套餐</span>
      </label>
    </div>

    <!-- 桌面端宽屏自适应完整表格（零截断、带真实 Logo 与机场简介） -->
    <div class="matrix-scroll">
      <table class="matrix-table tabular-nums">
        <thead>
          <tr>
            <th>计费周期</th>
            <th>品牌 Logo 与套餐简介</th>
            <th>标价</th>
            <th>用券实付 / 折算</th>
            <th>流量与倍率</th>
            <th>线路类型</th>
            <th class="col-act-th">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="p in visiblePlans"
            :key="p.id"
            :class="{ 'is-flagship-plan': p.isFlagship }"
          >
            <td class="col-cycle">
              <span class="cycle-pill" :class="`cycle-${p.cycle}`">{{ CYCLE_LABELS[p.cycle] }}</span>
            </td>
            <td class="col-brand">
              <div class="brand-cell">
                <img :src="p.logo" :alt="`${p.brandName} Logo`" width="34" height="34" loading="lazy" class="brand-mini-logo" />
                <div class="brand-cell-text">
                  <div class="brand-name-row">
                    <a :href="`/reviews/${p.brandSlug}/`" class="plan-brand-link">{{ p.brandName }}</a>
                    <span v-if="p.isFlagship" class="flag-chip">主推</span>
                  </div>
                  <div class="plan-sub-name">{{ p.planName }}</div>
                  <div class="plan-tagline">{{ p.tagline }}</div>
                </div>
              </div>
            </td>
            <td class="price-col">
              <strong>¥{{ p.listedPriceCny }}</strong>
              <span>{{ p.cycle === 'monthly' ? '/月' : p.cycle === 'annual' ? '/年' : '/次' }}</span>
            </td>
            <td class="col-coupon">
              <template v-if="p.isAnnualMonthlyEquivalent">
                <div class="equiv-warn">
                  年付约 ¥{{ p.afterCouponTotalCny ?? p.listedPriceCny }}
                  <strong>(折合 ¥{{ p.monthlyEquivalentCny.toFixed(1) }}/月)</strong>
                </div>
                <div class="coupon-hint">年付折算非月付{{ p.couponCode ? ` · 码 ${p.couponCode}` : '' }}</div>
              </template>
              <template v-else-if="p.cycle === 'oneTime'">
                <div>一次性 ¥{{ p.listedPriceCny }}</div>
                <div class="coupon-hint">约 ¥{{ (p.listedPriceCny / (p.oneTimeTrafficGb || 1)).toFixed(2) }}/GB · 不清零</div>
              </template>
              <template v-else>
                <div class="real-monthly">
                  {{ p.afterCouponTotalCny && p.afterCouponTotalCny < p.listedPriceCny ? `券后 ¥${p.afterCouponTotalCny}/月` : `实付 ¥${p.listedPriceCny}/月` }}
                </div>
                <div v-if="p.couponCode" class="coupon-hint">参考码：{{ p.couponCode }}</div>
              </template>
            </td>
            <td class="col-traffic">
              <div>{{ p.trafficDisplay }}</div>
              <div class="coupon-hint">{{ p.multiplier }} · {{ p.deviceLimit }}</div>
            </td>
            <td class="col-line">{{ p.lineType }}</td>
            <td class="act-col">
              <a :href="`/reviews/${p.brandSlug}/`" class="link-detail">档案</a>
              <a :href="p.registerUrl" target="_blank" rel="sponsored noopener noreferrer" class="link-go">官网 ↗</a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 移动端与窄视口独立套餐卡片（避免横向滚动找按钮） -->
    <div class="matrix-mobile-cards tabular-nums">
      <article v-for="p in visiblePlans" :key="`m-${p.id}`" class="m-plan-card" :class="{ 'is-flagship-plan': p.isFlagship }">
        <div class="m-top">
          <div class="brand-cell">
            <img :src="p.logo" :alt="`${p.brandName} Logo`" width="38" height="38" loading="lazy" class="brand-mini-logo" />
            <div>
              <div class="brand-name-row">
                <a :href="`/reviews/${p.brandSlug}/`" class="plan-brand-link">{{ p.brandName }}</a>
                <span class="cycle-pill" :class="`cycle-${p.cycle}`">{{ CYCLE_LABELS[p.cycle] }}</span>
              </div>
              <div class="plan-sub-name">{{ p.planName }}</div>
            </div>
          </div>
          <div class="m-price">
            <strong>¥{{ p.listedPriceCny }}</strong>
            <span>{{ p.cycle === 'monthly' ? '/月' : p.cycle === 'annual' ? '/年' : '/次' }}</span>
          </div>
        </div>

        <p class="m-tagline">{{ p.tagline }}</p>

        <div class="m-specs">
          <div>
            <span>实付/折算：</span>
            <strong v-if="p.isAnnualMonthlyEquivalent">年付约 ¥{{ p.afterCouponTotalCny ?? p.listedPriceCny }}（折合 ¥{{ p.monthlyEquivalentCny.toFixed(1) }}/月）</strong>
            <strong v-else-if="p.cycle === 'oneTime'">一次性 ¥{{ p.listedPriceCny }}（约 ¥{{ (p.listedPriceCny / (p.oneTimeTrafficGb || 1)).toFixed(2) }}/GB）</strong>
            <strong v-else>{{ p.afterCouponTotalCny && p.afterCouponTotalCny < p.listedPriceCny ? `券后约 ¥${p.afterCouponTotalCny}/月` : `真实月付 ¥${p.listedPriceCny}/月` }}</strong>
          </div>
          <div><span>流量与倍率：</span>{{ p.trafficDisplay }} · {{ p.multiplier }} · {{ p.deviceLimit }}</div>
          <div><span>线路架构：</span>{{ p.lineType }}<template v-if="p.couponCode"> · 优惠码 <code>{{ p.couponCode }}</code></template></div>
        </div>

        <div class="m-actions">
          <a :href="`/reviews/${p.brandSlug}/`" class="link-detail">查看品牌档案</a>
          <a :href="p.registerUrl" target="_blank" rel="sponsored noopener noreferrer" class="link-go">前往官方注册 ↗</a>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.plan-matrix {
  padding: 20px 22px;
  max-width: 100%;
  box-sizing: border-box;
}

.matrix-spotlight {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 14px 18px;
  margin-bottom: 16px;
  border-radius: 16px;
  background: linear-gradient(120deg, rgba(68, 104, 242, 0.08), rgba(195, 237, 230, 0.3));
}

.spot-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  flex: 1 1 360px;
}

.spot-logo {
  width: 38px;
  height: 38px;
  border-radius: 11px;
  object-fit: cover;
  flex-shrink: 0;
  background: #FFFFFF;
}

.spot-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 2px;
}

.spot-tag {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 99px;
  background: rgba(68, 104, 242, 0.14);
  color: var(--prism-accent-spectrum);
}

.spot-desc {
  margin: 0;
  font-size: 13px;
  color: var(--prism-ink-secondary);
  line-height: 1.5;
}

.spot-price-em {
  color: var(--prism-accent-spectrum);
}

.spot-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.matrix-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.cycle-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.cycle-tabs button {
  border: none;
  background: var(--prism-bg-aurora);
  color: var(--prism-ink-secondary);
  padding: 7px 14px;
  border-radius: 99px;
  font-family: inherit;
  font-size: 12.8px;
  font-weight: 700;
  cursor: pointer;
}

.cycle-tabs button.is-active {
  background: var(--prism-accent-spectrum);
  color: #FFFFFF;
}

.only1x-check {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.8px;
  font-weight: 600;
  color: var(--prism-ink-secondary);
  cursor: pointer;
}

.matrix-scroll {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.matrix-table {
  display: table;
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 13px;
  margin: 0;
  background: transparent;
  box-shadow: none;
}

.matrix-table th {
  text-align: left;
  padding: 11px 10px;
  background: rgba(228, 235, 244, 0.72);
  color: var(--prism-ink-primary);
  font-weight: 700;
  white-space: nowrap;
}

.matrix-table th:first-child {
  border-top-left-radius: 12px;
}

.matrix-table th:last-child {
  border-top-right-radius: 12px;
}

.matrix-table td {
  padding: 12px 10px;
  border-bottom: 1px solid rgba(228, 235, 244, 0.8);
  color: var(--prism-ink-secondary);
  vertical-align: middle;
  line-height: 1.48;
}

.matrix-table tr.is-flagship-plan td {
  background: rgba(240, 245, 255, 0.65);
}

.col-cycle {
  width: 104px;
  white-space: nowrap;
}

.col-brand {
  min-width: 210px;
}

.brand-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.brand-mini-logo {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  object-fit: cover;
  flex-shrink: 0;
  background: #FFFFFF;
  box-shadow: 0 2px 8px rgba(32, 43, 60, 0.08);
}

.brand-cell-text {
  min-width: 0;
}

.brand-name-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.flag-chip {
  font-size: 10.5px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 99px;
  background: rgba(68, 104, 242, 0.14);
  color: var(--prism-accent-spectrum);
}

.cycle-pill {
  display: inline-block;
  padding: 3px 9px;
  border-radius: 99px;
  font-size: 11.2px;
  font-weight: 700;
  white-space: nowrap;
}

.cycle-monthly {
  background: rgba(68, 104, 242, 0.11);
  color: var(--prism-accent-spectrum);
}

.cycle-annual {
  background: rgba(195, 237, 230, 0.58);
  color: #14584C;
}

.cycle-oneTime {
  background: rgba(215, 200, 255, 0.44);
  color: #4A318C;
}

.plan-brand-link {
  font-weight: 800;
  color: var(--prism-ink-primary);
  text-decoration: none;
  font-size: 13.8px;
}

.plan-sub-name {
  font-size: 12px;
  font-weight: 600;
  color: var(--prism-ink-secondary);
}

.plan-tagline {
  font-size: 11.2px;
  color: var(--prism-ink-muted);
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  max-width: 240px;
}

.price-col {
  white-space: nowrap;
}

.price-col strong {
  font-size: 15.5px;
  color: var(--prism-ink-primary);
}

.col-coupon {
  min-width: 128px;
}

.real-monthly {
  font-weight: 700;
  color: var(--prism-ink-primary);
}

.equiv-warn strong {
  color: var(--prism-accent-spectrum);
}

.coupon-hint {
  font-size: 11.2px;
  color: var(--prism-ink-muted);
}

.col-traffic {
  min-width: 120px;
}

.col-line {
  min-width: 100px;
}

.col-act-th {
  text-align: right !important;
}

.act-col {
  white-space: nowrap;
  text-align: right;
  width: 126px;
}

.link-detail,
.link-go {
  display: inline-block;
  padding: 5px 10px;
  border-radius: 99px;
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
}

.link-detail {
  background: var(--prism-surface-silver);
  color: var(--prism-ink-primary);
  margin-right: 6px;
}

.link-go {
  background: var(--prism-accent-spectrum);
  color: #FFFFFF !important;
}

/* 移动端卡片默认隐藏 */
.matrix-mobile-cards {
  display: none;
  flex-direction: column;
  gap: 12px;
}

.m-plan-card {
  background: var(--prism-bg-aurora);
  border-radius: 16px;
  padding: 14px 15px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.m-plan-card.is-flagship-plan {
  background: linear-gradient(135deg, rgba(240, 245, 255, 0.95), rgba(195, 237, 230, 0.25));
}

.m-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.m-price {
  text-align: right;
  flex-shrink: 0;
}

.m-price strong {
  font-size: 19px;
  color: var(--prism-ink-primary);
}

.m-tagline {
  margin: 0;
  font-size: 12px;
  color: var(--prism-ink-muted);
  line-height: 1.45;
}

.m-specs {
  font-size: 12.5px;
  color: var(--prism-ink-secondary);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.m-specs span {
  color: var(--prism-ink-muted);
}

.m-actions {
  display: flex;
  gap: 8px;
}

.m-actions .link-detail,
.m-actions .link-go {
  flex: 1;
  text-align: center;
  margin-right: 0;
  padding: 8px 10px;
}

@media (max-width: 960px) {
  .matrix-scroll {
    display: none;
  }
  .matrix-mobile-cards {
    display: flex;
  }
  .plan-matrix {
    padding: 16px 14px;
  }
}
</style>
