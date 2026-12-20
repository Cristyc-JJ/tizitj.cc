<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue';
import { useRoute } from 'vitepress';
import { PRIMARY_NAV } from '../data/navigation';
import SearchModal from './SearchModal.vue';

const route = useRoute();
const activeDropdown = ref<string | null>(null);
const mobileDrawerOpen = ref(false);
const expandedMobileGroup = ref<string | null>('梯子推荐');
const searchOpen = ref(false);
const isScrolled = ref(false);

function toggleMobileGroup(label: string) {
  expandedMobileGroup.value = expandedMobileGroup.value === label ? null : label;
}

function isCurrent(href: string): boolean {
  if (href === '/') return route.path === '/';
  const clean = href.split('#')[0];
  return route.path.startsWith(clean);
}

function onScroll() {
  isScrolled.value = window.scrollY > 12;
}

function onGlobalKey(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    searchOpen.value = !searchOpen.value;
  }
}

watch(
  () => route.path,
  () => {
    activeDropdown.value = null;
    mobileDrawerOpen.value = false;
  }
);

onMounted(() => {
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('keydown', onGlobalKey);
});

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('keydown', onGlobalKey);
});
</script>

<template>
  <header class="prism-header" :class="{ 'is-scrolled': isScrolled }">
    <div class="prism-container prism-header-inner">
      <!-- 品牌原创标志（中文品牌：权威梯子推荐，无虚构英文名） -->
      <a href="/" class="prism-brand-link" aria-label="权威梯子推荐 首页">
        <img src="/assets/brand/logo-mark.svg" alt="权威梯子推荐 光学棱镜标志" width="36" height="36" class="prism-brand-mark" />
        <span class="prism-brand-title">权威梯子推荐</span>
      </a>

      <!-- 桌面端 10 项一级导航 + 精致光学浮层菜单 -->
      <nav class="prism-desktop-nav" aria-label="主导航">
        <div
          v-for="item in PRIMARY_NAV"
          :key="item.label"
          class="prism-nav-entry"
          @mouseenter="activeDropdown = item.children ? item.label : null"
          @mouseleave="activeDropdown = null"
        >
          <a
            :href="item.href"
            class="prism-nav-link"
            :class="{ 'is-active': isCurrent(item.href) }"
            :aria-expanded="item.children ? activeDropdown === item.label : undefined"
          >
            <span>{{ item.label }}</span>
            <span v-if="item.badge" class="prism-nav-tag" :class="`is-${item.badge.toLowerCase()}`">{{ item.badge }}</span>
            <svg v-if="item.children" class="prism-nav-caret" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>

          <!-- 桌面端光学浮层下拉 -->
          <div
            v-if="item.children && activeDropdown === item.label"
            class="prism-dropdown-panel"
            role="menu"
          >
            <div class="prism-dropdown-grid">
              <a
                v-for="sub in item.children"
                :key="sub.href + sub.label"
                :href="sub.href"
                class="prism-dropdown-item"
                role="menuitem"
              >
                <span class="prism-dropdown-title">{{ sub.label }}</span>
                <span v-if="sub.desc" class="prism-dropdown-desc">{{ sub.desc }}</span>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <!-- 右侧搜索与移动端分组抽屉按钮 -->
      <div class="prism-header-actions">
        <button
          type="button"
          class="prism-search-trigger"
          aria-label="打开全站搜索"
          @click="searchOpen = true"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" stroke-linecap="round" />
          </svg>
          <span class="prism-search-text">搜索</span>
          <kbd class="prism-search-kbd">Ctrl K</kbd>
        </button>

        <button
          type="button"
          class="prism-drawer-btn"
          :aria-expanded="mobileDrawerOpen"
          aria-label="打开导航栏目菜单"
          @click="mobileDrawerOpen = !mobileDrawerOpen"
        >
          <svg v-if="!mobileDrawerOpen" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 7h16M4 12h16M4 17h12" stroke-linecap="round" />
          </svg>
          <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 6l12 12M18 6L6 18" stroke-linecap="round" />
          </svg>
        </button>
      </div>
    </div>

    <!-- 移动端与紧凑视口分组抽屉 -->
    <Teleport to="body">
      <div v-if="mobileDrawerOpen" class="prism-drawer-backdrop" @click.self="mobileDrawerOpen = false">
        <aside class="prism-drawer-panel" aria-label="移动端分组导航">
          <div class="prism-drawer-top">
            <a href="/" class="prism-brand-link" @click="mobileDrawerOpen = false">
              <img src="/assets/brand/logo-mark.svg" alt="权威梯子推荐" width="30" height="30" />
              <span class="prism-brand-title">权威梯子推荐</span>
            </a>
            <button type="button" class="prism-drawer-close" aria-label="关闭菜单" @click="mobileDrawerOpen = false">关闭</button>
          </div>

          <div class="prism-drawer-body">
            <div v-for="item in PRIMARY_NAV" :key="item.label" class="prism-drawer-group">
              <div class="prism-drawer-row">
                <a :href="item.href" class="prism-drawer-link" @click="mobileDrawerOpen = false">
                  <span>{{ item.label }}</span>
                  <span v-if="item.badge" class="prism-nav-tag" :class="`is-${item.badge.toLowerCase()}`">{{ item.badge }}</span>
                </a>
                <button
                  v-if="item.children"
                  type="button"
                  class="prism-drawer-expand"
                  :aria-expanded="expandedMobileGroup === item.label"
                  :aria-label="`展开 ${item.label} 子菜单`"
                  @click="toggleMobileGroup(item.label)"
                >
                  {{ expandedMobileGroup === item.label ? '收起' : '子项' }}
                </button>
              </div>
              <div v-if="item.children && expandedMobileGroup === item.label" class="prism-drawer-sublist">
                <a
                  v-for="sub in item.children"
                  :key="sub.href + sub.label"
                  :href="sub.href"
                  class="prism-drawer-subitem"
                  @click="mobileDrawerOpen = false"
                >
                  <strong>{{ sub.label }}</strong>
                  <span v-if="sub.desc">{{ sub.desc }}</span>
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </Teleport>

    <SearchModal :open="searchOpen" @close="searchOpen = false" />
  </header>
</template>

<style scoped>
.prism-header {
  position: sticky;
  top: 0;
  z-index: 100;
  height: var(--prism-header-height);
  background: rgba(247, 249, 252, 0.78);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  transition:
    background-color 0.2s ease,
    box-shadow 0.2s ease;
}

.prism-header.is-scrolled {
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 8px 28px -12px rgba(32, 43, 60, 0.09);
}

.prism-header-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.prism-brand-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
}

.prism-brand-mark {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
}

.prism-brand-title {
  font-size: 18px;
  font-weight: 800;
  color: var(--prism-ink-primary);
  letter-spacing: 0.01em;
  white-space: nowrap;
}

.prism-desktop-nav {
  display: flex;
  align-items: center;
  gap: 2px;
  min-width: 0;
}

.prism-nav-entry {
  position: relative;
}

.prism-nav-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 8px 10px;
  border-radius: var(--prism-radius-pill);
  font-size: 14px;
  font-weight: 600;
  color: var(--prism-ink-secondary);
  text-decoration: none;
  white-space: nowrap;
  transition:
    background-color 0.16s ease,
    color 0.16s ease;
}

.prism-nav-link:hover,
.prism-nav-link.is-active {
  color: var(--prism-accent-spectrum);
  background: rgba(68, 104, 242, 0.08);
}

.prism-nav-tag {
  font-size: 10px;
  font-weight: 800;
  padding: 1px 6px;
  border-radius: 99px;
  line-height: 1.35;
  letter-spacing: 0.02em;
}

.prism-nav-tag.is-hot {
  background: rgba(68, 104, 242, 0.14);
  color: var(--prism-accent-spectrum);
}

.prism-nav-tag.is-new {
  background: rgba(195, 237, 230, 0.72);
  color: #14584C;
}

.prism-nav-caret {
  opacity: 0.7;
}

.prism-dropdown-panel {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  padding-top: 10px;
  min-width: 288px;
  z-index: 120;
}

.prism-dropdown-grid {
  background: rgba(255, 255, 255, 0.97);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  box-shadow: var(--prism-shadow-dropdown);
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.prism-dropdown-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 14px;
  border-radius: 12px;
  text-decoration: none;
  transition: background-color 0.15s ease;
}

.prism-dropdown-item:hover {
  background: var(--prism-bg-aurora);
}

.prism-dropdown-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--prism-ink-primary);
}

.prism-dropdown-desc {
  font-size: 12px;
  color: var(--prism-ink-muted);
}

.prism-header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.prism-search-trigger {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 13px;
  border-radius: var(--prism-radius-pill);
  border: none;
  background: rgba(228, 235, 244, 0.72);
  color: var(--prism-ink-secondary);
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}

.prism-search-trigger:hover {
  background: var(--prism-surface-silver);
  color: var(--prism-ink-primary);
}

.prism-search-kbd {
  font-family: var(--prism-font-mono);
  font-size: 11px;
  background: #FFFFFF;
  padding: 2px 6px;
  border-radius: 6px;
  color: var(--prism-ink-muted);
}

.prism-drawer-btn {
  display: none;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: none;
  background: rgba(228, 235, 244, 0.72);
  color: var(--prism-ink-primary);
  cursor: pointer;
}

/* 在 <= 1360px 紧凑桌面端适度收紧间距，<= 1160px 切换分组抽屉，彻底杜绝 10 项导航重叠或右侧裁切 */
@media (max-width: 1400px) {
  .prism-nav-link {
    padding: 7px 6.5px;
    font-size: 13.2px;
    gap: 3px;
  }
  .prism-brand-title {
    font-size: 16px;
  }
  .prism-search-kbd {
    display: none;
  }
}

@media (max-width: 1280px) {
  .prism-desktop-nav {
    gap: 0;
  }
  .prism-nav-link {
    padding: 6px 5px;
    font-size: 12.6px;
  }
  .prism-nav-tag {
    display: none;
  }
  .prism-brand-title {
    font-size: 15.5px;
  }
  .prism-search-trigger {
    padding: 6px 10px;
    font-size: 12.6px;
  }
}

@media (max-width: 1120px) {
  .prism-desktop-nav {
    display: none;
  }
  .prism-drawer-btn {
    display: inline-flex;
  }
}

@media (max-width: 420px) {
  .prism-search-text {
    display: none;
  }
  .prism-search-trigger {
    padding: 8px 10px;
  }
  .prism-brand-title {
    font-size: 16.5px;
  }
}

/* 移动端抽屉样式 */
.prism-drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 190;
  background: rgba(32, 43, 60, 0.32);
  backdrop-filter: blur(6px);
  display: flex;
  justify-content: flex-end;
}

.prism-drawer-panel {
  width: min(360px, 88vw);
  height: 100%;
  background: #FFFFFF;
  box-shadow: -16px 0 44px rgba(32, 43, 60, 0.14);
  display: flex;
  flex-direction: column;
}

.prism-drawer-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 18px;
  background: var(--prism-bg-aurora);
}

.prism-drawer-close {
  border: none;
  background: var(--prism-surface-silver);
  color: var(--prism-ink-primary);
  padding: 6px 13px;
  border-radius: 99px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.prism-drawer-body {
  flex: 1;
  overflow-y: auto;
  padding: 14px 16px 28px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.prism-drawer-group {
  background: var(--prism-bg-aurora);
  border-radius: 14px;
  padding: 4px 10px;
}

.prism-drawer-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 42px;
}

.prism-drawer-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 15px;
  font-weight: 700;
  color: var(--prism-ink-primary);
  text-decoration: none;
}

.prism-drawer-expand {
  border: none;
  background: rgba(68, 104, 242, 0.1);
  color: var(--prism-accent-spectrum);
  border-radius: 99px;
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.prism-drawer-sublist {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 6px 0 10px;
}

.prism-drawer-subitem {
  display: flex;
  flex-direction: column;
  padding: 8px 10px;
  border-radius: 10px;
  background: #FFFFFF;
  text-decoration: none;
}

.prism-drawer-subitem strong {
  font-size: 13.5px;
  color: var(--prism-ink-primary);
}

.prism-drawer-subitem span {
  font-size: 12px;
  color: var(--prism-ink-muted);
}
</style>
