<script setup lang="ts">
import { computed, onMounted, onUnmounted, watch } from 'vue';
import { useData, useRoute } from 'vitepress';
import PortalHome from '../components/PortalHome.vue';
import PrismFooter from '../components/PrismFooter.vue';
import PrismHeader from '../components/PrismHeader.vue';
import { isEdgeNovaRegisterUrl, pickRandomEdgeNovaUrl } from '../data/edge-nova-links';
import { initRevealObserver } from '../motion/directives';
import DocKnowledgeLayout from './DocKnowledgeLayout.vue';
import NotFoundView from './NotFoundView.vue';
import PortalEditorialLayout from './PortalEditorialLayout.vue';

const { page, frontmatter } = useData();
const route = useRoute();

const DOC_LAYOUT_SET = new Set(['KnowledgeLayout', 'TutorialLayout', 'FAQLayout']);

const activeShell = computed(() => {
  if (page.value.isNotFound || frontmatter.value.layout === '404') return 'not-found';
  const l = (frontmatter.value.layout as string) || 'RecommendationLayout';
  if (l === 'portal-home' || l === 'home') return 'portal-home';
  if (DOC_LAYOUT_SET.has(l)) return 'doc-knowledge';
  return 'portal-editorial';
});

let cleanupReveal: (() => void) | null = null;

function handleEdgeNovaLinkActivate(event: MouseEvent) {
  if (event.type === 'auxclick' && event.button !== 1) return;
  const target = event.target as Element | null;
  const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
  if (!anchor) return;
  if (isEdgeNovaRegisterUrl(anchor.getAttribute('href'))) {
    anchor.setAttribute('href', pickRandomEdgeNovaUrl());
  }
}

onMounted(() => {
  cleanupReveal = initRevealObserver();
  document.addEventListener('click', handleEdgeNovaLinkActivate, true);
  document.addEventListener('auxclick', handleEdgeNovaLinkActivate, true);
});

watch(
  () => route.path,
  () => {
    cleanupReveal?.();
    setTimeout(() => {
      cleanupReveal = initRevealObserver();
    }, 80);
  }
);

onUnmounted(() => {
  cleanupReveal?.();
  document.removeEventListener('click', handleEdgeNovaLinkActivate, true);
  document.removeEventListener('auxclick', handleEdgeNovaLinkActivate, true);
});
</script>

<template>
  <div class="prism-app-root">
    <PrismHeader />

    <!-- 8. PageTransition 页面切换柔和淡入过渡 -->
    <Transition name="prism-page-fade" mode="out-in">
      <div :key="route.path" class="prism-route-view">
        <NotFoundView v-if="activeShell === 'not-found'" />
        <PortalHome v-else-if="activeShell === 'portal-home'" />
        <DocKnowledgeLayout v-else-if="activeShell === 'doc-knowledge'" />
        <PortalEditorialLayout v-else />
      </div>
    </Transition>

    <PrismFooter />
  </div>
</template>

<style scoped>
.prism-app-root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.prism-route-view {
  flex: 1;
}
</style>
