<script setup lang="ts">
import { computed, ref } from 'vue';
import { Content, useData, useRoute } from 'vitepress';
import { useArticleOutline } from '../composables/useArticleOutline';
import { CLIENTS } from '../data/clients';
import { DOC_SIDEBARS } from '../data/navigation';
import BreadcrumbBar from '../components/BreadcrumbBar.vue';
import RelatedContentPanel from '../components/RelatedContentPanel.vue';

const route = useRoute();
const { frontmatter } = useData();
const { headings } = useArticleOutline('.prism-prose');

const mobileSidebarOpen = ref(false);
const compactTocOpen = ref(false);

const layoutType = computed(() => (frontmatter.value.layout as string) || 'KnowledgeLayout');

const sidebarGroups = computed(() => {
  const p = route.path;
  if (p.startsWith('/clients')) return DOC_SIDEBARS.clients;
  if (p.startsWith('/ai')) return DOC_SIDEBARS.ai;
  if (p.startsWith('/guide') || p.startsWith('/compare') || p.startsWith('/airport')) return DOC_SIDEBARS.guide;
  return DOC_SIDEBARS.network;
});

const clientRecord = computed(() => {
  const slug = frontmatter.value.clientSlug as string | undefined;
  return slug ? CLIENTS.find((c) => c.slug === slug) : undefined;
});
</script>

<template>
  <main class="doc-knowledge-shell">
    <div class="doc-container">
      <!-- 移动端多级文档目录开关 -->
      <div class="doc-mobile-controls">
        <button type="button" class="doc-ctrl-btn" @click="mobileSidebarOpen = !mobileSidebarOpen">
          {{ mobileSidebarOpen ? '关闭专题导航栏' : '浏览本专题多级目录' }}
        </button>
        <button v-if="headings.length > 0" type="button" class="doc-ctrl-btn is-sub" @click="compactTocOpen = !compactTocOpen">
          {{ compactTocOpen ? '收起本页大纲' : `本页小节 (${headings.length})` }}
        </button>
      </div>

      <!-- 窄/中等视口本页折叠大纲（< 1320px 自动接管右侧栏，严禁三栏同时挤压正文！） -->
      <div v-if="compactTocOpen && headings.length > 0" class="compact-outline-box prism-crystal-panel">
        <ul>
          <li v-for="h in headings" :key="h.id" :class="`lvl-${h.level}`">
            <a :href="`#${h.id}`" @click="compactTocOpen = false">{{ h.text }}</a>
          </li>
        </ul>
      </div>

      <div class="doc-grid" :class="{ 'is-faq-mode': layoutType === 'FAQLayout' }">
        <!-- 左侧实用多级文档侧边栏（FAQLayout 全宽检索模式除外） -->
        <aside
          v-if="layoutType !== 'FAQLayout'"
          class="doc-left-sidebar"
          :class="{ 'is-mobile-open': mobileSidebarOpen }"
          aria-label="知识库多级导航"
        >
          <div class="sidebar-card prism-glass-card">
            <div v-for="grp in sidebarGroups" :key="grp.title" class="sb-group">
              <span class="sb-title">{{ grp.title }}</span>
              <ul>
                <li v-for="item in grp.items" :key="item.href">
                  <a
                    :href="item.href"
                    :class="{ 'is-active': route.path === item.href }"
                    @click="mobileSidebarOpen = false"
                  >
                    {{ item.label }}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </aside>

        <!-- 中央充足宽舒正文区（820px+） -->
        <article class="doc-center-article">
          <header class="doc-header prism-glass-card prism-light-sweep">
            <BreadcrumbBar />

            <!-- 客户端教程专属官方正版核验信息卡 -->
            <div v-if="layoutType === 'TutorialLayout' && clientRecord" class="tutorial-app-card">
              <img :src="clientRecord.logo" :alt="`${clientRecord.name} 官方图标`" width="60" height="60" class="tut-logo" />
              <div class="tut-info">
                <div class="tut-badges">
                  <span class="prism-badge prism-badge--spectrum">{{ clientRecord.kindLabel }}</span>
                  <span class="prism-badge prism-badge--cyan">{{ clientRecord.license }}</span>
                  <span class="tut-date tabular-nums">官方源核验：{{ clientRecord.verifiedAt }}</span>
                </div>
                <h1>{{ frontmatter.h1 || frontmatter.title }}</h1>
                <p class="tut-meta">
                  支持系统：<strong>{{ clientRecord.platforms.join(' / ') }}</strong> · 核心引擎：<strong>{{ clientRecord.coreEngine }}</strong>
                </p>
                <div class="tut-official-btns">
                  <a
                    v-if="clientRecord.officialRepo"
                    :href="clientRecord.officialRepo"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="prism-btn prism-btn--primary prism-btn--sm"
                  >
                    GitHub 官方开源仓库 ↗
                  </a>
                  <a
                    v-if="clientRecord.officialReleaseUrl"
                    :href="clientRecord.officialReleaseUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="prism-btn prism-btn--ghost prism-btn--sm"
                  >
                    官方 Releases 发布页 ↗
                  </a>
                  <a
                    v-if="clientRecord.officialStoreUrl"
                    :href="clientRecord.officialStoreUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="prism-btn prism-btn--primary prism-btn--sm"
                  >
                    官方应用商店入口 ↗
                  </a>
                </div>
              </div>
            </div>

            <template v-else>
              <div class="doc-kicker">
                <span class="prism-badge prism-badge--cyan">
                  {{ layoutType === 'FAQLayout' ? '分类问题检索中心' : frontmatter.categoryLabel || '网络技术与分流百科' }}
                </span>
                <span class="tabular-nums">更新核验：{{ frontmatter.updatedAt || '2026-12-20' }}</span>
              </div>
              <h1>{{ frontmatter.h1 || frontmatter.title }}</h1>
              <p v-if="frontmatter.description" class="doc-desc">{{ frontmatter.description }}</p>
            </template>
          </header>

          <div class="prism-prose prism-crystal-panel doc-prose-body">
            <Content />
          </div>

          <!-- 页面特定 FAQ（若配置） -->
          <section v-if="Array.isArray(frontmatter.faqs) && frontmatter.faqs.length > 0 && layoutType !== 'FAQLayout'" class="doc-faq prism-crystal-panel">
            <h2>常见排障问答</h2>
            <div v-for="f in frontmatter.faqs" :key="f.q" class="doc-faq-item">
              <h3>{{ f.q }}</h3>
              <p>{{ f.a }}</p>
            </div>
          </section>

          <RelatedContentPanel :items="frontmatter.related" />
        </article>

        <!-- 右侧目录：仅在 >= 1320px 宽屏桌面展开，低于 1320px 自动折叠隐藏，绝不三栏挤压正文 -->
        <aside v-if="headings.length > 0 && layoutType !== 'FAQLayout'" class="doc-right-toc" aria-label="本页小节大纲">
          <div class="toc-panel prism-glass-card">
            <span class="toc-head">本页大纲</span>
            <ul>
              <li v-for="h in headings" :key="h.id" :class="`lvl-${h.level}`">
                <a :href="`#${h.id}`">{{ h.text }}</a>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  </main>
</template>

<style scoped>
.doc-knowledge-shell {
  padding-top: 20px;
}

.doc-container {
  width: 100%;
  max-width: var(--prism-portal-max);
  margin: 0 auto;
  padding: 0 24px;
}

.doc-grid {
  display: grid;
  grid-template-columns: 224px minmax(0, 1fr) 196px;
  gap: 20px;
  align-items: start;
}

.doc-grid.is-faq-mode {
  grid-template-columns: minmax(0, 1080px);
  justify-content: center;
}

.doc-left-sidebar {
  position: sticky;
  top: 92px;
}

.sidebar-card {
  padding: 18px 16px;
  max-height: calc(100vh - 120px);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.sb-title {
  display: block;
  font-size: 12px;
  font-weight: 800;
  color: var(--prism-ink-muted);
  letter-spacing: 0.04em;
  padding: 0 8px 6px;
}

.sb-group ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.sb-group a {
  display: block;
  padding: 8px 10px;
  border-radius: 10px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--prism-ink-secondary);
  text-decoration: none;
  line-height: 1.4;
}

.sb-group a:hover,
.sb-group a.is-active {
  background: rgba(68, 104, 242, 0.1);
  color: var(--prism-accent-spectrum);
}

.doc-center-article {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.doc-header {
  padding: 26px 32px;
}

.doc-kicker {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
  font-size: 12.5px;
  color: var(--prism-ink-muted);
}

.doc-header h1 {
  margin: 0 0 10px;
  font-size: clamp(1.62rem, 2.3vw, 2.15rem);
  line-height: 1.3;
  color: var(--prism-ink-primary);
}

.doc-desc {
  margin: 0;
  font-size: 15.5px;
  line-height: 1.7;
  color: var(--prism-ink-secondary);
}

.tutorial-app-card {
  display: flex;
  align-items: flex-start;
  gap: 18px;
}

.tut-logo {
  width: 60px;
  height: 60px;
  border-radius: 16px;
  object-fit: cover;
  flex-shrink: 0;
  background: var(--prism-bg-aurora);
}

.tut-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.tut-date {
  font-size: 12px;
  color: var(--prism-ink-muted);
}

.tut-meta {
  margin: 0 0 14px;
  font-size: 14px;
  color: var(--prism-ink-secondary);
}

.tut-official-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.doc-prose-body {
  padding: 34px 40px;
}

.doc-right-toc {
  position: sticky;
  top: 92px;
}

.toc-panel {
  padding: 16px 16px;
  max-height: calc(100vh - 120px);
  overflow-y: auto;
}

.toc-head {
  display: block;
  font-size: 12px;
  font-weight: 800;
  color: var(--prism-accent-spectrum);
  margin-bottom: 10px;
}

.toc-panel ul,
.compact-outline-box ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.toc-panel li.lvl-3,
.compact-outline-box li.lvl-3 {
  padding-left: 12px;
}

.toc-panel a,
.compact-outline-box a {
  font-size: 12.8px;
  line-height: 1.45;
  color: var(--prism-ink-secondary);
  text-decoration: none;
}

.doc-faq {
  padding: 26px 32px;
}

.doc-faq h2 {
  margin: 0 0 16px;
  font-size: 19px;
}

.doc-faq-item {
  padding: 14px 16px;
  border-radius: 14px;
  background: var(--prism-bg-aurora);
  margin-bottom: 10px;
}

.doc-faq-item h3 {
  margin: 0 0 6px;
  font-size: 15px;
}

.doc-faq-item p {
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
  color: var(--prism-ink-secondary);
}

.doc-mobile-controls {
  display: none;
  gap: 10px;
  margin-bottom: 14px;
}

.doc-ctrl-btn {
  flex: 1;
  border: none;
  background: #FFFFFF;
  color: var(--prism-ink-primary);
  padding: 10px 14px;
  border-radius: 14px;
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 700;
  box-shadow: var(--prism-shadow-crystal);
  cursor: pointer;
}

.doc-ctrl-btn.is-sub {
  color: var(--prism-accent-spectrum);
}

.compact-outline-box {
  padding: 16px 18px;
  margin-bottom: 16px;
}

/* < 1320px 自动隐藏右侧目录，保持双栏宽舒，绝不三栏挤压正文 */
@media (max-width: 1320px) {
  .doc-grid {
    grid-template-columns: 236px minmax(0, 1fr);
  }
  .doc-right-toc {
    display: none;
  }
  .doc-mobile-controls {
    display: flex;
  }
  .doc-mobile-controls .doc-ctrl-btn:first-child {
    display: none;
  }
}

/* < 980px 左侧栏也转为可展开抽屉，正文独占全宽 */
@media (max-width: 980px) {
  .doc-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .doc-mobile-controls .doc-ctrl-btn:first-child {
    display: inline-block;
  }
  .doc-left-sidebar {
    display: none;
    position: static;
  }
  .doc-left-sidebar.is-mobile-open {
    display: block;
  }
}

@media (max-width: 768px) {
  .doc-container {
    padding: 0 14px;
  }
  .doc-header,
  .doc-prose-body,
  .doc-faq {
    padding: 20px 16px;
  }
  .tutorial-app-card {
    flex-direction: column;
  }
}
</style>
