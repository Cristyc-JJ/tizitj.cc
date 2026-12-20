<script setup lang="ts">
import { computed, ref } from 'vue';

const monthlyPrice = ref(22);
const nominalGb = ref(100);
const multiplier = ref(1);
const resetWastePercent = ref(15);

const usableGb = computed(() => {
  const m = multiplier.value > 0 ? multiplier.value : 1;
  return Number((nominalGb.value / m).toFixed(1));
});

const consumedRealisticGb = computed(() => {
  const factor = Math.max(0.1, (100 - resetWastePercent.value) / 100);
  return Number((usableGb.value * factor).toFixed(1));
});

const nominalCostPerGb = computed(() =>
  nominalGb.value > 0 ? Number((monthlyPrice.value / nominalGb.value).toFixed(3)) : 0
);

const effectiveCostPerGb = computed(() =>
  consumedRealisticGb.value > 0 ? Number((monthlyPrice.value / consumedRealisticGb.value).toFixed(3)) : 0
);
</script>

<template>
  <section class="mult-tool prism-glass-card prism-light-sweep" aria-label="流量倍率成本计算器">
    <div class="mult-head">
      <span class="prism-badge prism-badge--cyan">原创工具二 · 流量倍率核算</span>
      <h3>流量倍率与真实每 GB 有效成本计算器</h3>
      <p>同样标称 100GB/月，若主力专线节点设为 2x 或 3x 倍率，真实可用流量会直接成倍缩水。调整下方滑块查看真实每 GB 单价：</p>
    </div>

    <div class="mult-layout">
      <div class="mult-controls">
        <div class="control-item">
          <div class="control-top">
            <label for="m-price">实付月费（元）</label>
            <strong class="tabular-nums">¥{{ monthlyPrice }}</strong>
          </div>
          <input id="m-price" v-model.number="monthlyPrice" type="range" min="6" max="150" step="1" />
        </div>

        <div class="control-item">
          <div class="control-top">
            <label for="m-gb">套餐标称月流量（GB）</label>
            <strong class="tabular-nums">{{ nominalGb }} GB</strong>
          </div>
          <input id="m-gb" v-model.number="nominalGb" type="range" min="30" max="1000" step="10" />
        </div>

        <div class="control-item">
          <div class="control-top">
            <label for="m-mult">主力节点平均流量倍率</label>
            <strong class="tabular-nums">{{ multiplier }}x 倍率</strong>
          </div>
          <div class="mult-presets">
            <button
              v-for="m in [1, 1.5, 2, 3, 5]"
              :key="m"
              type="button"
              :class="{ 'is-on': multiplier === m }"
              @click="multiplier = m"
            >
              {{ m }}x
            </button>
          </div>
        </div>

        <div class="control-item">
          <div class="control-top">
            <label for="m-waste">月末未用完清零余量比例</label>
            <strong class="tabular-nums">{{ resetWastePercent }}%</strong>
          </div>
          <input id="m-waste" v-model.number="resetWastePercent" type="range" min="0" max="60" step="5" />
        </div>
      </div>

      <div class="mult-summary tabular-nums">
        <div class="sum-box">
          <span>理论可跑满真实流量</span>
          <strong>{{ usableGb }} GB</strong>
          <small>标称 {{ nominalGb }}GB ÷ {{ multiplier }}x 倍率</small>
        </div>
        <div class="sum-box">
          <span>扣除月末清零后的实际消耗量</span>
          <strong>{{ consumedRealisticGb }} GB</strong>
          <small>按月末剩余 {{ resetWastePercent }}% 自动归零估算</small>
        </div>
        <div class="sum-box">
          <span>表面纸面单价</span>
          <strong>¥{{ nominalCostPerGb }} / GB</strong>
          <small>仅按广告标称流量粗算</small>
        </div>
        <div class="sum-box is-accent">
          <span>真实有效每 GB 成本</span>
          <strong>¥{{ effectiveCostPerGb }} / GB</strong>
          <small>倍率与清零修正后的真实单价</small>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mult-tool {
  padding: 24px 26px;
  margin: 24px 0;
}

.mult-head h3 {
  margin: 8px 0 6px;
  font-size: 19px;
}

.mult-head p {
  margin: 0 0 18px;
  font-size: 13.8px;
  color: var(--prism-ink-secondary);
}

.mult-layout {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 20px;
}

.mult-controls {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.control-item {
  background: rgba(247, 249, 252, 0.9);
  padding: 12px 14px;
  border-radius: 14px;
}

.control-top {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 6px;
}

.control-item input[type='range'] {
  width: 100%;
  accent-color: var(--prism-accent-spectrum);
}

.mult-presets {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.mult-presets button {
  flex: 1;
  min-width: 48px;
  padding: 6px 10px;
  border: none;
  border-radius: 10px;
  background: #FFFFFF;
  color: var(--prism-ink-secondary);
  font-weight: 700;
  cursor: pointer;
}

.mult-presets button.is-on {
  background: var(--prism-accent-spectrum);
  color: #FFFFFF;
}

.mult-summary {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.sum-box {
  background: #FFFFFF;
  border-radius: 16px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
}

.sum-box.is-accent {
  background: linear-gradient(135deg, rgba(68, 104, 242, 0.12), rgba(215, 200, 255, 0.28));
}

.sum-box span {
  font-size: 12px;
  font-weight: 700;
  color: var(--prism-ink-muted);
}

.sum-box strong {
  font-size: 21px;
  font-weight: 800;
  color: var(--prism-ink-primary);
}

.sum-box.is-accent strong {
  color: var(--prism-accent-spectrum);
}

.sum-box small {
  font-size: 11.5px;
  color: var(--prism-ink-secondary);
}

@media (max-width: 820px) {
  .mult-layout,
  .mult-summary {
    grid-template-columns: 1fr;
  }
}
</style>
