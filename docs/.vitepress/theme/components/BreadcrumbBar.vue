<script setup lang="ts">
import { computed } from 'vue';
import { useData, useRoute } from 'vitepress';

const route = useRoute();
const { frontmatter } = useData();

const LABELS: Record<string, string> = {
  ranking: '梯子推荐排行榜',
  annual: '年度专题',
  '2026': '2026 年度梯子总结',
  '2027': '2027 梯子推荐前瞻',
  reviews: '品牌评测档案',
  compare: '套餐与成本研究',
  guide: '梯子选购指南',
  clients: '官方客户端中心',
  ai: '官方 AI 工具中心',
  network: '网络技术百科',
  airport: '机场推荐专题',
  faq: '常见问题库',
  about: '关于本站'
};

const crumbs = computed(() => {
  const parts = route.path.split('/').filter(Boolean);
  const list: { label: string; href: string; current: boolean }[] = [
    { label: '首页', href: '/', current: parts.length === 0 }
  ];
  let acc = '';
  parts.forEach((seg, idx) => {
    acc += `/${seg}`;
    const isLast = idx === parts.length - 1;
    // Map virtual parent segments to real existing hub pages to avoid 404 breadcrumbs
    let href = `${acc}/`;
    if (seg === 'annual' && !isLast) href = '/annual/2026/';
    else if (seg === 'compare' && !isLast) href = '/compare/plans/';
    else if (seg === 'guide' && !isLast) href = '/guide/complete-selection-guide/';
    const label = isLast
      ? (frontmatter.value.breadcrumbTitle || LABELS[seg] || frontmatter.value.title || seg)
      : (LABELS[seg] || seg);
    list.push({ label, href, current: isLast });
  });
  return list;
});
</script>

<template>
  <nav v-if="crumbs.length > 1" class="prism-breadcrumb" aria-label="面包屑导航">
    <ol>
      <li v-for="(c, idx) in crumbs" :key="c.href + idx">
        <a v-if="!c.current" :href="c.href">{{ c.label }}</a>
        <span v-else aria-current="page">{{ c.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.prism-breadcrumb ol {
  list-style: none;
  margin: 0 0 12px;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--prism-ink-muted);
}

.prism-breadcrumb li:not(:last-child)::after {
  content: "/";
  margin-left: 6px;
  opacity: 0.45;
}

.prism-breadcrumb a {
  color: var(--prism-ink-secondary);
  text-decoration: none;
  font-weight: 500;
}

.prism-breadcrumb a:hover {
  color: var(--prism-accent-spectrum);
}

.prism-breadcrumb span[aria-current='page'] {
  color: var(--prism-ink-primary);
  font-weight: 700;
}
</style>
