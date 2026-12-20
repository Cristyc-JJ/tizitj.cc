<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { useData } from 'vitepress';
import { KEYWORD_MAP } from '../data/keyword-map';

const props = defineProps<{ open: boolean }>();
const emit = defineEmits<{ (e: 'close'): void }>();

const { theme } = useData();
const query = ref('');
const inputRef = ref<HTMLInputElement | null>(null);
const loading = ref(false);
const pagefindReady = ref(false);
const results = ref<{ url: string; title: string; excerpt: string }[]>([]);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let pagefindInstance: any = null;

async function ensurePagefind() {
  if (pagefindInstance || typeof window === 'undefined') return;
  try {
    const pfPath = '/pagefind/pagefind.js';
    pagefindInstance = await import(/* @vite-ignore */ pfPath);
    if (pagefindInstance?.init) {
      await pagefindInstance.init();
    }
    pagefindReady.value = true;
  } catch {
    pagefindReady.value = false;
  }
}

async function runSearch(q: string) {
  const trimmed = q.trim();
  if (!trimmed) {
    results.value = KEYWORD_MAP.slice(0, 7).map((k) => ({
      url: k.url,
      title: k.pageTitle.replace(/｜权威梯子推荐$/, ''),
      excerpt: `主关键词：${k.primaryKeyword} · ${k.differentiationAsset}`
    }));
    return;
  }

  loading.value = true;
  await ensurePagefind();

  if (pagefindInstance?.search) {
    try {
      const searchRes = await pagefindInstance.search(trimmed);
      const top = await Promise.all(
        (searchRes?.results || []).slice(0, 10).map((r: { data: () => Promise<{ url: string; meta?: { title?: string }; excerpt?: string }> }) => r.data())
      );
      results.value = top.map((item) => ({
        url: item.url,
        title: item.meta?.title || item.url,
        excerpt: item.excerpt || ''
      }));
      loading.value = false;
      return;
    } catch {
      // Fallback to keyword ledger search in dev mode
    }
  }

  const lower = trimmed.toLowerCase();
  results.value = KEYWORD_MAP.filter(
    (k) =>
      k.pageTitle.toLowerCase().includes(lower) ||
      k.primaryKeyword.toLowerCase().includes(lower) ||
      k.secondaryKeywords.some((s) => s.toLowerCase().includes(lower)) ||
      k.differentiationAsset.toLowerCase().includes(lower)
  )
    .slice(0, 10)
    .map((k) => ({
      url: k.url,
      title: k.pageTitle.replace(/｜权威梯子推荐$/, ''),
      excerpt: `${k.primaryKeyword} — ${k.differentiationAsset}`
    }));
  loading.value = false;
}

watch(
  () => props.open,
  async (val) => {
    if (val) {
      await nextTick();
      inputRef.value?.focus();
      runSearch(query.value);
    }
  }
);

watch(query, (val) => {
  runSearch(val);
});

function onKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (props.open) emit('close');
  } else if (e.key === 'Escape' && props.open) {
    emit('close');
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown);
});
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="prism-search-overlay" role="dialog" aria-modal="true" aria-label="全站全文搜索" @click.self="emit('close')">
      <div class="prism-search-dialog prism-glass-card prism-light-sweep">
        <div class="prism-search-bar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" stroke-linecap="round" />
          </svg>
          <input
            ref="inputRef"
            v-model="query"
            type="search"
            class="prism-search-input"
            placeholder="搜索梯子品牌、套餐价格、优惠码、客户端或 AI 连接排障..."
            aria-label="输入搜索关键词"
          />
          <button type="button" class="prism-search-esc" @click="emit('close')">关闭 ESC</button>
        </div>

        <div class="prism-search-meta">
          <span>
            检索引擎：{{ theme.searchProvider === 'algolia' ? 'Algolia 增强搜索' : pagefindReady ? 'Pagefind 全站静态索引' : 'Pagefind 静态索引（开发态台账速查）' }}
          </span>
          <span v-if="loading">正在检索...</span>
        </div>

        <div class="prism-search-results">
          <a
            v-for="item in results"
            :key="item.url"
            :href="item.url"
            class="prism-search-hit"
            @click="emit('close')"
          >
            <div class="prism-search-hit-title">{{ item.title }}</div>
            <!-- eslint-disable-next-line vue/no-v-html -->
            <div class="prism-search-hit-excerpt" v-html="item.excerpt" />
          </a>
          <div v-if="!loading && results.length === 0" class="prism-search-empty">
            未找到匹配「{{ query }}」的内容，建议尝试搜索品牌名（如“边缘节点”“光年梯”）、“套餐”、“IEPL”或“Clash”。
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.prism-search-overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(32, 43, 60, 0.34);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 8vh 16px 24px;
}

.prism-search-dialog {
  width: 100%;
  max-width: 680px;
  background: rgba(255, 255, 255, 0.96);
  box-shadow: var(--prism-shadow-dropdown);
  padding: 18px;
}

.prism-search-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  background: var(--prism-bg-aurora);
  border-radius: var(--prism-radius-row);
  color: var(--prism-accent-spectrum);
}

.prism-search-input {
  flex: 1;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 16px;
  color: var(--prism-ink-primary);
  outline: none;
  min-width: 0;
}

.prism-search-esc {
  border: none;
  background: var(--prism-surface-silver);
  color: var(--prism-ink-secondary);
  font-size: 12px;
  font-weight: 600;
  padding: 5px 10px;
  border-radius: 99px;
  cursor: pointer;
  white-space: nowrap;
}

.prism-search-meta {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--prism-ink-muted);
  padding: 10px 6px 8px;
}

.prism-search-results {
  max-height: 56vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.prism-search-hit {
  display: block;
  padding: 12px 14px;
  border-radius: var(--prism-radius-sm);
  background: rgba(247, 249, 252, 0.85);
  text-decoration: none;
  transition: background-color 0.16s ease;
}

.prism-search-hit:hover {
  background: rgba(228, 235, 244, 0.72);
}

.prism-search-hit-title {
  font-size: 15px;
  font-weight: 700;
  color: var(--prism-ink-primary);
  margin-bottom: 4px;
}

.prism-search-hit-excerpt {
  font-size: 13px;
  color: var(--prism-ink-secondary);
  line-height: 1.55;
}

.prism-search-hit-excerpt :deep(mark) {
  background: rgba(68, 104, 242, 0.16);
  color: var(--prism-accent-spectrum);
  border-radius: 4px;
  padding: 0 3px;
}

.prism-search-empty {
  padding: 24px 12px;
  text-align: center;
  font-size: 14px;
  color: var(--prism-ink-muted);
}
</style>
