<script setup lang="ts">
import { computed, ref } from 'vue';
import { GRADE_DEFINITIONS, RANKING_CRITERIA, RANKING_ENTRIES, RANKING_LAST_VERIFIED } from '../data/ranking';

const props = defineProps<{
  previewLimit?: number;
  hideFilters?: boolean;
  boardTitle?: string;
  boardSubtitle?: string;
  initialPrice?: 'all' | 'le15' | '16to25';
  initialCycle?: 'all' | 'monthly' | 'annual' | 'oneTime';
  initialGrade?: 'all' | 'S' | 'A' | 'B';
}>();

const keyword = ref('');
const priceFilter = ref<'all' | 'le15' | '16to25'>(props.initialPrice || 'all');
const cycleFilter = ref<'all' | 'monthly' | 'annual' | 'oneTime'>(props.initialCycle || 'all');
const gradeFilter = ref<'all' | 'S' | 'A' | 'B'>(props.initialGrade || 'all');
const showMethodology = ref(false);

const filteredEntries = computed(() => {
  let list = RANKING_ENTRIES.filter((entry) => {
    const b = entry.brand;
    if (keyword.value.trim()) {
      const q = keyword.value.trim().toLowerCase();
      const hay = `${b.name} ${b.lineType} ${b.protocols.join(' ')} ${b.tagline}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (priceFilter.value === 'le15') {
      const effectiveEntry = b.couponCode && b.lowestMonthlyEntryCny > 15 ? b.lowestMonthlyEntryCny * 0.72 : b.lowestMonthlyEntryCny;
      if (b.lowestMonthlyEntryCny > 15 && effectiveEntry > 15.6) return false;
    } else if (priceFilter.value === '16to25') {
      if (b.lowestMonthlyEntryCny < 16 || b.lowestMonthlyEntryCny > 25) return false;
    }
    if (cycleFilter.value !== 'all') {
      if (!entry.cyclesAvailable.includes(cycleFilter.value)) return false;
    }
    if (gradeFilter.value !== 'all') {
      if (b.editorialGrade !== gradeFilter.value) return false;
    }
    return true;
  });

  if (props.previewLimit && props.previewLimit > 0) {
    list = list.slice(0, props.previewLimit);
  }
  return list;
});

function resetFilters() {
  keyword.value = '';
  priceFilter.value = 'all';
  cycleFilter.value = 'all';
  gradeFilter.value = 'all';
}
</script>

<template>
  <div class="ranking-board">
    <div v-if="boardTitle" class="board-banner">
      <div class="board-banner-text">
        <h2>{{ boardTitle }}</h2>
        <p v-if="boardSubtitle">{{ boardSubtitle }}</p>
      </div>
      <span class="prism-badge prism-badge--cyan tabular-nums">12 家完整收录 · 核验 {{ RANKING_LAST_VERIFIED }}</span>
    </div>

    <!-- 顶部核验状态与多维筛选控制面板 -->
    <div v-if="!hideFilters" class="ranking-toolbar prism-glass-card">
      <div class="toolbar-meta">
        <div class="meta-badges">
          <span class="prism-badge prism-badge--spectrum">最近核验日期：{{ RANKING_LAST_VERIFIED }}</span>
          <span class="prism-badge prism-badge--silver">收录品牌：12 家（展示顺序 ≠ 单一测速排名）</span>
        </div>
        <button type="button" class="method-toggle" @click="showMethodology = !showMethodology">
          {{ showMethodology ? '收起 S/A/B 评价标准' : '查看公开评价方法与商业分离原则' }}
        </button>
      </div>

      <!-- 展开式公开评价方法说明 -->
      <div v-if="showMethodology" class="methodology-drawer">
        <p class="method-lead">
          <strong>商业推广与客观资料评级严格分离</strong>：边缘节点作为全站唯一商业重点推广展示于首位（显式标记商业属性），但<strong>不因商业合作虚构最高分</strong>。本站不编造实时网速、延迟或在线率，S/A/B 等级完全依据以下 100 分制公开可核验参数评定：
        </p>
        <div class="criteria-grid">
          <div v-for="c in RANKING_CRITERIA" :key="c.key" class="criterion-item">
            <div class="criterion-head">
              <strong>{{ c.title }}</strong>
              <span class="tabular-nums">{{ c.weight }} 分</span>
            </div>
            <p>{{ c.rule }}</p>
          </div>
        </div>
        <div class="grade-legend">
          <span v-for="(def, gKey) in GRADE_DEFINITIONS" :key="gKey" class="legend-pill">
            <strong>{{ def.label }}</strong>（{{ def.range }}）：{{ def.meaning }}
          </span>
        </div>
      </div>

      <!-- 四维实时筛选栏 -->
      <div class="filter-controls">
        <div class="filter-field">
          <label for="rank-brand-q">品牌 / 协议检索</label>
          <input
            id="rank-brand-q"
            v-model="keyword"
            type="search"
            placeholder="输入品牌名、IPLC、VLESS、Hysteria2..."
          />
        </div>

        <div class="filter-field">
          <label for="rank-price">月付价格带</label>
          <select id="rank-price" v-model="priceFilter">
            <option value="all">全部价格区间</option>
            <option value="le15">¥15 及折后约 ¥15.5 内</option>
            <option value="16to25">常规标价 ¥16–¥25/月</option>
          </select>
        </div>

        <div class="filter-field">
          <label for="rank-cycle">计费周期覆盖</label>
          <select id="rank-cycle" v-model="cycleFilter">
            <option value="all">全部计费周期</option>
            <option value="monthly">支持月付方案</option>
            <option value="annual">公开年付特惠方案</option>
            <option value="oneTime">提供一次性不限时流量包</option>
          </select>
        </div>

        <div class="filter-field">
          <label for="rank-grade">资料完整度评级</label>
          <select id="rank-grade" v-model="gradeFilter">
            <option value="all">全部完整度等级</option>
            <option value="S">S 级（多周期与倍率高度完整）</option>
            <option value="A">A 级（核心档位清晰）</option>
            <option value="B">B 级（起步价已核实·细项见面板）</option>
          </select>
        </div>
      </div>
    </div>

    <!-- 桌面端原创横向排名结构 + 移动端独立品牌信息卡 -->
    <TransitionGroup name="rank-list" tag="div" class="ranking-rows">
      <article
        v-for="item in filteredEntries"
        :key="item.brand.id"
        class="ranking-row prism-crystal-panel prism-floating-brand"
        :class="{ 'is-flagship-row': item.brand.isFlagshipCommercial }"
      >
        <!-- 列 1：展示序号 + 真实品牌 Logo + 品牌名称与商业/评级双徽章 -->
        <div class="col-brand">
          <span class="rank-num tabular-nums">{{ String(item.displayRank).padStart(2, '0') }}</span>
          <img
            :src="item.brand.logo"
            :alt="`${item.brand.name} 真实品牌标志`"
            width="44"
            height="44"
            loading="lazy"
            class="brand-avatar"
          />
          <div class="brand-title-wrap">
            <div class="brand-name-line">
              <a :href="`/reviews/${item.brand.slug}/`" class="brand-name">{{ item.brand.name }}</a>
              <span v-if="item.brand.isFlagshipCommercial" class="prism-badge prism-badge--sponsored">
                重点推广
              </span>
              <span
                class="grade-chip tabular-nums"
                :class="`grade-${item.brand.editorialGrade}`"
                :title="`公开资料透明度得分：${item.brand.editorialScore}/100`"
              >
                {{ item.brand.editorialGrade }} 级 · {{ item.brand.editorialScore }}分
              </span>
            </div>
            <p class="brand-brief">{{ item.brand.tagline }}</p>
          </div>
        </div>

        <!-- 列 2：套餐价格、流量与计费周期 -->
        <div class="col-pricing tabular-nums">
          <div class="pricing-primary">{{ item.primaryMonthlyText }}</div>
          <div class="pricing-sub">{{ item.annualOrSpecialText }}</div>
          <div class="pricing-traffic">流量：{{ item.brand.trafficSummary }}</div>
        </div>

        <!-- 列 3：线路架构、协议与客户端支持 -->
        <div class="col-tech">
          <div class="tech-line">
            <strong>{{ item.brand.lineType }}</strong>
          </div>
          <div class="tech-meta">协议：{{ item.brand.protocols.join(' / ') }}</div>
          <div class="tech-meta">兼容：{{ item.brand.compatibleClients.slice(0, 4).join(' · ') }}</div>
        </div>

        <!-- 列 4：优惠码、核验时间与双操作入口 -->
        <div class="col-actions">
          <div class="verify-stamp tabular-nums">
            <span v-if="item.brand.couponCode" class="coupon-tag">优惠码 {{ item.brand.couponCode }}</span>
            <span class="date-tag">核验 {{ item.brand.verifiedAt }}</span>
          </div>
          <div class="action-buttons">
            <a :href="`/reviews/${item.brand.slug}/`" class="prism-btn prism-btn--ghost prism-btn--sm">
              品牌报告
            </a>
            <a
              :href="item.brand.registerUrl"
              target="_blank"
              rel="sponsored noopener noreferrer"
              class="prism-btn prism-btn--primary prism-btn--sm"
            >
              注册入口 ↗
            </a>
          </div>
        </div>
      </article>
    </TransitionGroup>

    <div v-if="filteredEntries.length === 0" class="ranking-empty prism-crystal-panel">
      <p>当前筛选条件下暂无匹配品牌，请放宽价格或计费周期条件。</p>
      <button type="button" class="prism-btn prism-btn--ghost prism-btn--sm" @click="resetFilters">
        重置全部筛选条件
      </button>
    </div>
  </div>
</template>

<style scoped>
.ranking-board {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.board-banner {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  padding: 6px 4px 2px;
}

.board-banner h2 {
  margin: 0 0 4px;
  font-size: clamp(1.28rem, 1.8vw, 1.62rem);
  color: var(--prism-ink-primary);
}

.board-banner p {
  margin: 0;
  font-size: 13.8px;
  color: var(--prism-ink-secondary);
}

.ranking-toolbar {
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.toolbar-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.meta-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.method-toggle {
  border: none;
  background: var(--prism-accent-soft);
  color: var(--prism-accent-spectrum);
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  padding: 6px 14px;
  border-radius: 99px;
  cursor: pointer;
}

.methodology-drawer {
  background: rgba(247, 249, 252, 0.92);
  border-radius: 16px;
  padding: 16px 18px;
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--prism-ink-secondary);
}

.method-lead {
  margin: 0 0 12px;
}

.criteria-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 12px;
}

.criterion-item {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 12px;
}

.criterion-head {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--prism-ink-primary);
  margin-bottom: 4px;
}

.criterion-head span {
  color: var(--prism-accent-spectrum);
  font-weight: 700;
}

.criterion-item p {
  margin: 0;
  font-size: 12px;
  color: var(--prism-ink-muted);
}

.grade-legend {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12.2px;
}

.filter-controls {
  display: grid;
  grid-template-columns: 1.3fr repeat(3, 1fr);
  gap: 12px;
}

.filter-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.filter-field label {
  font-size: 12px;
  font-weight: 700;
  color: var(--prism-ink-muted);
}

.filter-field input,
.filter-field select {
  width: 100%;
  height: 40px;
  padding: 0 12px;
  border: none;
  border-radius: 12px;
  background: var(--prism-bg-aurora);
  color: var(--prism-ink-primary);
  font-family: inherit;
  font-size: 13.5px;
  box-shadow: inset 0 0 0 1px rgba(165, 184, 250, 0.32);
  outline: none;
}

.filter-field input:focus,
.filter-field select:focus {
  box-shadow: inset 0 0 0 1.5px var(--prism-accent-spectrum);
  background: #FFFFFF;
}

.ranking-rows {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ranking-row {
  display: grid;
  grid-template-columns: 1.45fr 1.25fr 1.15fr 0.95fr;
  align-items: center;
  gap: 18px;
  padding: 18px 22px;
  border-radius: var(--prism-radius-panel);
}

.ranking-row.is-flagship-row {
  background: linear-gradient(100deg, #FFFFFF 0%, rgba(240, 245, 255, 0.94) 65%, rgba(195, 237, 230, 0.25) 100%);
  box-shadow: var(--prism-shadow-elevated);
}

.col-brand {
  display: flex;
  align-items: center;
  gap: 13px;
  min-width: 0;
}

.rank-num {
  font-size: 17px;
  font-weight: 800;
  color: var(--prism-ink-muted);
  width: 26px;
  flex-shrink: 0;
}

.is-flagship-row .rank-num {
  color: var(--prism-accent-spectrum);
}

.brand-avatar {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  object-fit: cover;
  flex-shrink: 0;
  background: var(--prism-bg-aurora);
}

.brand-title-wrap {
  min-width: 0;
}

.brand-name-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
  margin-bottom: 4px;
}

.brand-name {
  font-size: 17px;
  font-weight: 800;
  color: var(--prism-ink-primary);
  text-decoration: none;
}

.brand-name:hover {
  color: var(--prism-accent-spectrum);
}

.grade-chip {
  font-size: 11.5px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 99px;
}

.grade-S {
  background: rgba(68, 104, 242, 0.11);
  color: var(--prism-accent-spectrum);
}

.grade-A {
  background: rgba(195, 237, 230, 0.55);
  color: #14584C;
}

.grade-B {
  background: var(--prism-surface-silver);
  color: var(--prism-ink-secondary);
}

.brand-brief {
  margin: 0;
  font-size: 12.8px;
  color: var(--prism-ink-secondary);
  line-height: 1.48;
}

.col-pricing {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.pricing-primary {
  font-size: 14.5px;
  font-weight: 800;
  color: var(--prism-ink-primary);
}

.pricing-sub {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--prism-accent-spectrum);
}

.pricing-traffic {
  font-size: 12px;
  color: var(--prism-ink-muted);
}

.col-tech {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12.5px;
  color: var(--prism-ink-secondary);
}

.tech-line strong {
  color: var(--prism-ink-primary);
  font-size: 13.5px;
}

.tech-meta {
  color: var(--prism-ink-muted);
}

.col-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
}

.verify-stamp {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 6px;
  font-size: 11.5px;
}

.coupon-tag {
  background: rgba(215, 200, 255, 0.38);
  color: #482F8A;
  padding: 2px 8px;
  border-radius: 99px;
  font-weight: 700;
}

.date-tag {
  color: var(--prism-ink-muted);
  padding: 2px 4px;
}

.action-buttons {
  display: flex;
  gap: 8px;
}

.ranking-empty {
  padding: 32px;
  text-align: center;
  color: var(--prism-ink-secondary);
}

/* 平板与移动端自动切换为独立品牌信息卡，零横向挤压与零溢出 */
@media (max-width: 1120px) {
  .criteria-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .filter-controls {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .ranking-row {
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }
  .col-actions {
    align-items: flex-start;
  }
  .verify-stamp {
    justify-content: flex-start;
  }
}

@media (max-width: 680px) {
  .filter-controls,
  .criteria-grid,
  .ranking-row {
    grid-template-columns: 1fr;
  }
  .ranking-row {
    padding: 16px;
  }
  .action-buttons {
    width: 100%;
  }
  .action-buttons .prism-btn {
    flex: 1;
  }
}
</style>
