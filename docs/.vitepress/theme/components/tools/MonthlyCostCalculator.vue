<script setup lang="ts">
import { computed, ref } from 'vue';
import { PLANS } from '../../data/plans';

const presetId = ref('edge-annual-45g');
const listedPrice = ref(89);
const cycleMonths = ref(12);
const discountRate = ref(0.8); // 8折码 xk808 -> 0.8
const referenceMonthly = ref(15);

function applyPreset() {
  const found = PLANS.find((p) => p.id === presetId.value);
  if (!found) return;
  listedPrice.value = found.listedPriceCny;
  cycleMonths.value = found.cycle === 'annual' ? 12 : found.cycle === 'oneTime' ? 6 : 1;
  if (found.afterCouponTotalCny && found.listedPriceCny > 0) {
    discountRate.value = Number((found.afterCouponTotalCny / found.listedPriceCny).toFixed(2));
  } else {
    discountRate.value = 1;
  }
}

const actualOutlay = computed(() => Number((listedPrice.value * discountRate.value).toFixed(2)));
const monthlyAverage = computed(() =>
  cycleMonths.value > 0 ? Number((actualOutlay.value / cycleMonths.value).toFixed(2)) : actualOutlay.value
);
const dailyCost = computed(() => Number((monthlyAverage.value / 30).toFixed(2)));
const breakEvenMonths = computed(() =>
  referenceMonthly.value > 0 ? Number((actualOutlay.value / referenceMonthly.value).toFixed(1)) : 0
);
</script>

<template>
  <section class="tool-box prism-glass-card prism-light-sweep" aria-label="套餐月均成本计算器">
    <div class="tool-header">
      <span class="prism-badge prism-badge--spectrum">原创工具一 · 真实数据运算</span>
      <h3>套餐月均成本与年付回本月数计算器</h3>
      <p>输入公开标价、付款周期与优惠券折扣，精确还原“一次实付现金流”与“对标单月套餐的盈亏平衡月数”。</p>
    </div>

    <div class="tool-grid">
      <div class="tool-inputs">
        <div class="field">
          <label for="calc-preset">快速载入已核实真实套餐样本</label>
          <select id="calc-preset" v-model="presetId" @change="applyPreset">
            <option v-for="p in PLANS" :key="p.id" :value="p.id">
              {{ p.brandName }} - {{ p.planName }}（标价 ¥{{ p.listedPriceCny }}）
            </option>
          </select>
        </div>

        <div class="field-row">
          <div class="field">
            <label for="calc-price">套餐标价（元）</label>
            <input id="calc-price" v-model.number="listedPrice" type="number" min="1" max="5000" step="0.5" />
          </div>
          <div class="field">
            <label for="calc-months">覆盖月数（一次性包填预计使用月数）</label>
            <input id="calc-months" v-model.number="cycleMonths" type="number" min="1" max="36" step="1" />
          </div>
        </div>

        <div class="field-row">
          <div class="field">
            <label for="calc-discount">优惠券系数（如 8 折填 0.8，无券填 1）</label>
            <input id="calc-discount" v-model.number="discountRate" type="number" min="0.4" max="1" step="0.05" />
          </div>
          <div class="field">
            <label for="calc-ref">对比基准单月价（元/月）</label>
            <input id="calc-ref" v-model.number="referenceMonthly" type="number" min="5" max="500" step="1" />
          </div>
        </div>
      </div>

      <div class="tool-results tabular-nums">
        <div class="res-card is-highlight">
          <span class="res-label">折算月均成本</span>
          <strong class="res-value">¥{{ monthlyAverage }}<small>/月</small></strong>
          <span class="res-sub">
            {{ cycleMonths > 1 ? `注：属于 ${cycleMonths} 个月周期折算值，非按月扣费` : '真实单月支付金额' }}
          </span>
        </div>

        <div class="res-mini-grid">
          <div class="res-card">
            <span class="res-label">当次实际总支出</span>
            <strong class="res-value-sm">¥{{ actualOutlay }}</strong>
          </div>
          <div class="res-card">
            <span class="res-label">日均折算开销</span>
            <strong class="res-value-sm">¥{{ dailyCost }}/天</strong>
          </div>
          <div class="res-card is-full">
            <span class="res-label">相对 ¥{{ referenceMonthly }}/月 单月方案的回本阈值</span>
            <strong class="res-value-sm">需连续稳定使用满 {{ breakEvenMonths }} 个月以上才比按月买更省钱</strong>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tool-box {
  padding: 24px 26px;
  margin: 24px 0;
}

.tool-header h3 {
  margin: 8px 0 6px;
  font-size: 19px;
  color: var(--prism-ink-primary);
}

.tool-header p {
  margin: 0 0 18px;
  font-size: 13.8px;
  color: var(--prism-ink-secondary);
}

.tool-grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 20px;
  align-items: stretch;
}

.tool-inputs {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.field-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.field label {
  font-size: 12.2px;
  font-weight: 700;
  color: var(--prism-ink-secondary);
}

.field input,
.field select {
  height: 40px;
  padding: 0 12px;
  border-radius: 12px;
  border: none;
  background: var(--prism-bg-aurora);
  box-shadow: inset 0 0 0 1px rgba(165, 184, 250, 0.35);
  font-family: inherit;
  font-size: 14px;
  color: var(--prism-ink-primary);
}

.tool-results {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.res-card {
  background: #FFFFFF;
  border-radius: 16px;
  padding: 14px 16px;
  box-shadow: 0 4px 14px rgba(32, 43, 60, 0.04);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.res-card.is-highlight {
  background: linear-gradient(135deg, rgba(68, 104, 242, 0.09), rgba(195, 237, 230, 0.32));
}

.res-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--prism-ink-muted);
}

.res-value {
  font-size: 30px;
  font-weight: 800;
  color: var(--prism-accent-spectrum);
  line-height: 1.1;
}

.res-value small {
  font-size: 14px;
  font-weight: 600;
}

.res-value-sm {
  font-size: 15.5px;
  font-weight: 800;
  color: var(--prism-ink-primary);
}

.res-sub {
  font-size: 12px;
  color: var(--prism-ink-secondary);
}

.res-mini-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.res-card.is-full {
  grid-column: 1 / -1;
}

@media (max-width: 820px) {
  .tool-grid,
  .field-row {
    grid-template-columns: 1fr;
  }
}
</style>
