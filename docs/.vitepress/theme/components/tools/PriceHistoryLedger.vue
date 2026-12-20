<script setup lang="ts">
import { PRICE_BAND_SUMMARY_2026, PRICE_HISTORY_RECORDS } from '../../data/price-history';
</script>

<template>
  <section id="price-history" class="price-ledger prism-crystal-panel" aria-label="年度价格结构与历史观察记录">
    <div class="pl-head">
      <span class="prism-badge prism-badge--cyan">原创工具八 · 公开价格实证归档</span>
      <h3>2026 年度四大价格带分布与实际核验变动记录</h3>
      <p>
        说明：以下仅收录经多源交叉核实的真实公开定价与批次差异记录（统计截止至 2026-12-20），不虚构未采集月份的平滑历史曲线。
      </p>
    </div>

    <div class="band-cards tabular-nums">
      <div v-for="b in PRICE_BAND_SUMMARY_2026" :key="b.band" class="band-card">
        <span class="band-name">{{ b.band }}</span>
        <strong class="band-range">{{ b.range }}</strong>
        <span class="band-traffic">常见配额：{{ b.traffic }}</span>
        <p>{{ b.caveat }}</p>
      </div>
    </div>

    <div class="ledger-table-wrap">
      <table class="ledger-table tabular-nums">
        <thead>
          <tr>
            <th>记录周期</th>
            <th>涉及品牌</th>
            <th>观察档位</th>
            <th>公开标价记录</th>
            <th>用券折算口径</th>
            <th>核验备注与依据</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="rec in PRICE_HISTORY_RECORDS" :key="rec.recordedDate + rec.brandName + rec.planCategory">
            <td>{{ rec.recordedDate }}</td>
            <td>
              <a :href="`/reviews/${rec.brandSlug}/`">{{ rec.brandName }}</a>
            </td>
            <td>{{ rec.planCategory }}</td>
            <td>{{ rec.observedPrice }}</td>
            <td>{{ rec.effectiveEquivalent }}</td>
            <td>{{ rec.observationNote }}（{{ rec.sourceBasis }}）</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.price-ledger {
  padding: 24px 26px;
  margin: 24px 0;
}

.pl-head h3 {
  margin: 8px 0 6px;
  font-size: 19px;
}

.pl-head p {
  margin: 0 0 18px;
  font-size: 13.5px;
  color: var(--prism-ink-secondary);
}

.band-cards {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 20px;
}

.band-card {
  background: var(--prism-bg-aurora);
  border-radius: 16px;
  padding: 14px 15px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.band-name {
  font-size: 12px;
  font-weight: 700;
  color: var(--prism-accent-spectrum);
}

.band-range {
  font-size: 14.5px;
  font-weight: 800;
  color: var(--prism-ink-primary);
}

.band-traffic {
  font-size: 12px;
  font-weight: 600;
  color: var(--prism-ink-muted);
}

.band-card p {
  margin: 4px 0 0;
  font-size: 12.2px;
  line-height: 1.55;
  color: var(--prism-ink-secondary);
}

.ledger-table-wrap {
  width: 100%;
  overflow-x: auto;
}

.ledger-table {
  display: table;
  width: 100%;
  min-width: 760px;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 13px;
  margin: 0;
  background: transparent;
  box-shadow: none;
}

.ledger-table th {
  background: rgba(228, 235, 244, 0.65);
  padding: 11px 12px;
  text-align: left;
  font-weight: 700;
  color: var(--prism-ink-primary);
}

.ledger-table td {
  padding: 11px 12px;
  border-bottom: 1px solid rgba(228, 235, 244, 0.8);
  color: var(--prism-ink-secondary);
  vertical-align: top;
  line-height: 1.55;
}

@media (max-width: 960px) {
  .band-cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .band-cards {
    grid-template-columns: 1fr;
  }
}
</style>
