import { nextTick, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vitepress';

export interface OutlineHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export function useArticleOutline(containerSelector = '.prism-prose') {
  const headings = ref<OutlineHeading[]>([]);
  const route = useRoute();

  const collect = async () => {
    if (typeof document === 'undefined') return;
    await nextTick();
    const root = document.querySelector(containerSelector);
    if (!root) {
      headings.value = [];
      return;
    }
    const nodes = Array.from(root.querySelectorAll('h2[id], h3[id]'));
    headings.value = nodes
      .map((el) => ({
        id: el.id,
        text: (el.textContent || '').replace(/^#\s*|\s*#$/g, '').trim(),
        level: (el.tagName === 'H2' ? 2 : 3) as 2 | 3
      }))
      .filter((h) => h.id && h.text);
  };

  onMounted(collect);
  watch(() => route.path, () => {
    setTimeout(collect, 60);
  });

  return {
    headings,
    refreshOutline: collect
  };
}
