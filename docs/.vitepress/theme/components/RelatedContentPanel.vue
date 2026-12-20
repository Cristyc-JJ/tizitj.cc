<script setup lang="ts">
export interface RelatedLinkItem {
  title: string;
  href: string;
  reason?: string;
}

defineProps<{
  items?: RelatedLinkItem[];
}>();
</script>

<template>
  <aside v-if="items && items.length > 0" class="related-panel prism-crystal-panel" aria-label="关联主题延伸阅读">
    <div class="related-head">
      <span class="prism-badge prism-badge--silver">同主题延伸研究</span>
      <h3>下一步推荐阅读</h3>
    </div>
    <div class="related-grid">
      <a v-for="it in items" :key="it.href" :href="it.href" class="related-card prism-floating-brand">
        <strong>{{ it.title }}</strong>
        <span v-if="it.reason">{{ it.reason }}</span>
      </a>
    </div>
  </aside>
</template>

<style scoped>
.related-panel {
  margin-top: 44px;
  padding: 24px 26px;
}

.related-head h3 {
  margin: 8px 0 14px;
  font-size: 18px;
  color: var(--prism-ink-primary);
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.related-card {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 14px 16px;
  border-radius: 15px;
  background: var(--prism-bg-aurora);
  text-decoration: none;
}

.related-card strong {
  font-size: 14.5px;
  color: var(--prism-ink-primary);
  line-height: 1.45;
}

.related-card span {
  font-size: 12.5px;
  color: var(--prism-ink-secondary);
  line-height: 1.5;
}

@media (max-width: 680px) {
  .related-grid {
    grid-template-columns: 1fr;
  }
}
</style>
