<script setup lang="ts">
import { ref } from 'vue';
import { SITE_EDITORIAL_LOGS, SOURCE_VERIFICATIONS } from '../../data/sources';

const showAllBrands = ref(false);
</script>

<template>
  <section class="verify-timeline prism-crystal-panel" aria-label="品牌资料核验时间轴">
    <div class="vt-head">
      <div>
        <span class="prism-badge prism-badge--cyan">原创工具五 · 可追溯信息来源</span>
        <h3>品牌公开入口核验时间轴与未确认字段清单</h3>
      </div>
      <button type="button" class="vt-toggle" @click="showAllBrands = !showAllBrands">
        {{ showAllBrands ? '收起至前 6 家摘要' : '展开全部 12 家核验明细' }}
      </button>
    </div>

    <!-- 站点版本日志 -->
    <div class="editorial-logs">
      <div v-for="log in SITE_EDITORIAL_LOGS" :key="log.date + log.version" class="log-item">
        <span class="log-date tabular-nums">{{ log.date }} · {{ log.version }}</span>
        <strong>{{ log.scope }}</strong>
        <p>{{ log.detail }}</p>
      </div>
    </div>

    <!-- 12 品牌探测与核验边界 -->
    <div class="vt-list">
      <div
        v-for="ev in showAllBrands ? SOURCE_VERIFICATIONS : SOURCE_VERIFICATIONS.slice(0, 6)"
        :key="ev.brandId"
        class="vt-card"
      >
        <div class="vt-card-top">
          <a :href="`/reviews/${ev.brandId}/`" class="vt-brand">{{ ev.brandName }}</a>
          <span class="vt-status tabular-nums">{{ ev.httpStatus }}</span>
          <span class="vt-date tabular-nums">核验于 {{ ev.checkedAt }}</span>
        </div>
        <div class="vt-row">
          <span class="tag-ok">已核实公开事实</span>
          <span>{{ ev.publicFactsConfirmed }}</span>
        </div>
        <div class="vt-row">
          <span class="tag-pending">待面板登录确认</span>
          <span>{{ ev.pendingPanelVerification }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.verify-timeline {
  padding: 24px 26px;
  margin: 24px 0;
}

.vt-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}

.vt-head h3 {
  margin: 8px 0 0;
  font-size: 19px;
}

.vt-toggle {
  border: none;
  background: var(--prism-accent-soft);
  color: var(--prism-accent-spectrum);
  padding: 7px 15px;
  border-radius: 99px;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.editorial-logs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 18px;
}

.log-item {
  background: var(--prism-bg-aurora);
  border-radius: 14px;
  padding: 14px 16px;
}

.log-date {
  display: block;
  font-size: 12px;
  font-weight: 700;
  color: var(--prism-accent-spectrum);
  margin-bottom: 4px;
}

.log-item strong {
  font-size: 14px;
  color: var(--prism-ink-primary);
}

.log-item p {
  margin: 6px 0 0;
  font-size: 12.8px;
  line-height: 1.6;
  color: var(--prism-ink-secondary);
}

.vt-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.vt-card {
  background: rgba(247, 249, 252, 0.85);
  border-radius: 15px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12.8px;
}

.vt-card-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.vt-brand {
  font-size: 15px;
  font-weight: 800;
  color: var(--prism-ink-primary);
  text-decoration: none;
}

.vt-status {
  background: var(--prism-success-bg);
  color: var(--prism-success-ink);
  font-size: 11.5px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 99px;
}

.vt-date {
  margin-left: auto;
  font-size: 11.5px;
  color: var(--prism-ink-muted);
}

.vt-row {
  display: flex;
  flex-direction: column;
  gap: 3px;
  line-height: 1.55;
  color: var(--prism-ink-secondary);
}

.tag-ok,
.tag-pending {
  display: inline-block;
  align-self: flex-start;
  font-size: 11px;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: 6px;
}

.tag-ok {
  background: rgba(68, 104, 242, 0.1);
  color: var(--prism-accent-spectrum);
}

.tag-pending {
  background: var(--prism-warning-bg);
  color: var(--prism-warning-ink);
}

@media (max-width: 820px) {
  .editorial-logs,
  .vt-list {
    grid-template-columns: 1fr;
  }
}
</style>
