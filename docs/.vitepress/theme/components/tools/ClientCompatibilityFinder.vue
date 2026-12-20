<script setup lang="ts">
import { computed, ref } from 'vue';
import { CLIENTS, type SoftwareKind } from '../../data/clients';

const selectedOs = ref<'all' | 'Windows' | 'macOS' | 'iOS' | 'Android' | 'Linux' | 'Apple TV'>('all');
const selectedKind = ref<'all' | SoftwareKind>('all');

const matchedClients = computed(() =>
  CLIENTS.filter((c) => {
    if (selectedOs.value !== 'all' && !c.platforms.includes(selectedOs.value)) return false;
    if (selectedKind.value !== 'all' && c.kind !== selectedKind.value) return false;
    return true;
  })
);
</script>

<template>
  <section class="client-finder prism-glass-card prism-light-sweep" aria-label="客户端系统兼容查询工具">
    <div class="finder-top">
      <div>
        <span class="prism-badge prism-badge--spectrum">原创工具四 · 官方仓库溯源</span>
        <h3>代理客户端与内核系统兼容查询器</h3>
      </div>

      <div class="finder-filters">
        <div class="os-pills">
          <button
            v-for="os in ['all', 'Windows', 'macOS', 'iOS', 'Android', 'Linux', 'Apple TV'] as const"
            :key="os"
            type="button"
            :class="{ 'is-active': selectedOs === os }"
            @click="selectedOs = os"
          >
            {{ os === 'all' ? '全部系统' : os }}
          </button>
        </div>
        <div class="kind-pills">
          <button type="button" :class="{ 'is-active': selectedKind === 'all' }" @click="selectedKind = 'all'">全部类型</button>
          <button type="button" :class="{ 'is-active': selectedKind === 'client' }" @click="selectedKind = 'client'">图形代理客户端</button>
          <button type="button" :class="{ 'is-active': selectedKind === 'core' }" @click="selectedKind = 'core'">底层代理内核</button>
        </div>
      </div>
    </div>

    <div class="client-store-grid">
      <article v-for="c in matchedClients" :key="c.id" class="client-card prism-floating-brand">
        <div class="client-card-head">
          <img :src="c.logo" :alt="`${c.name} 官方图标`" width="52" height="52" loading="lazy" class="client-icon" />
          <div>
            <div class="client-title-row">
              <h4>{{ c.name }}</h4>
              <span class="kind-badge" :class="`is-${c.kind}`">{{ c.kindLabel }}</span>
            </div>
            <div class="client-os-list">{{ c.platforms.join(' · ') }}</div>
          </div>
        </div>

        <p class="client-desc">{{ c.summary }}</p>

        <div class="client-meta">
          <div><strong>驱动引擎：</strong>{{ c.coreEngine }}</div>
          <div><strong>协议支持：</strong>{{ c.protocolsSupported.slice(0, 5).join(' / ') }}</div>
        </div>

        <div class="client-links">
          <a :href="c.tutorialPath" class="btn-tutorial">安装与配置教程</a>
          <a
            v-if="c.officialReleaseUrl || c.officialRepo"
            :href="c.officialReleaseUrl || c.officialRepo!"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-official"
          >
            GitHub 官方发布 ↗
          </a>
          <a
            v-else-if="c.officialStoreUrl"
            :href="c.officialStoreUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-official"
          >
            App Store 官方页 ↗
          </a>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.client-finder {
  padding: 24px 26px;
  margin: 20px 0;
}

.finder-top {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 20px;
}

.finder-top h3 {
  margin: 8px 0 0;
  font-size: 20px;
}

.finder-filters {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
}

.os-pills,
.kind-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.os-pills button,
.kind-pills button {
  border: none;
  background: var(--prism-bg-aurora);
  color: var(--prism-ink-secondary);
  padding: 6px 13px;
  border-radius: 99px;
  font-family: inherit;
  font-size: 12.8px;
  font-weight: 700;
  cursor: pointer;
}

.os-pills button.is-active,
.kind-pills button.is-active {
  background: var(--prism-accent-spectrum);
  color: #FFFFFF;
}

.client-store-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.client-card {
  background: #FFFFFF;
  border-radius: 20px;
  padding: 18px 20px;
  box-shadow: 0 6px 20px rgba(32, 43, 60, 0.045);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.client-card-head {
  display: flex;
  align-items: center;
  gap: 14px;
}

.client-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  object-fit: cover;
  background: var(--prism-bg-aurora);
  flex-shrink: 0;
}

.client-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.client-title-row h4 {
  margin: 0;
  font-size: 17px;
  color: var(--prism-ink-primary);
}

.kind-badge {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 99px;
}

.kind-badge.is-client {
  background: rgba(68, 104, 242, 0.1);
  color: var(--prism-accent-spectrum);
}

.kind-badge.is-core {
  background: rgba(215, 200, 255, 0.45);
  color: #4D358C;
}

.client-os-list {
  font-size: 12px;
  color: var(--prism-ink-muted);
  margin-top: 2px;
}

.client-desc {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.62;
  color: var(--prism-ink-secondary);
}

.client-meta {
  font-size: 12.2px;
  color: var(--prism-ink-muted);
  background: var(--prism-bg-aurora);
  padding: 10px 12px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.client-meta strong {
  color: var(--prism-ink-primary);
}

.client-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: auto;
}

.btn-tutorial,
.btn-official {
  flex: 1;
  text-align: center;
  padding: 8px 12px;
  border-radius: 99px;
  font-size: 12.8px;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
}

.btn-tutorial {
  background: var(--prism-surface-silver);
  color: var(--prism-ink-primary);
}

.btn-official {
  background: var(--prism-accent-spectrum);
  color: #FFFFFF !important;
}

@media (max-width: 820px) {
  .client-store-grid {
    grid-template-columns: 1fr;
  }
}
</style>
