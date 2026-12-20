<script setup lang="ts">
import { computed, ref } from 'vue';
import { Content, useData } from 'vitepress';
import { useArticleOutline } from '../composables/useArticleOutline';
import { getBrandBySlug } from '../data/brands';
import { CYCLE_LABELS, getPlansByBrand } from '../data/plans';
import BreadcrumbBar from '../components/BreadcrumbBar.vue';
import EdgeNovaSpotlight from '../components/EdgeNovaSpotlight.vue';
import RankingBoard from '../components/RankingBoard.vue';
import RelatedContentPanel from '../components/RelatedContentPanel.vue';

const { frontmatter } = useData();
const { headings } = useArticleOutline('.prism-prose');
const mobileTocOpen = ref(false);

const layoutType = computed(() => (frontmatter.value.layout as string) || 'RecommendationLayout');

const brandRecord = computed(() => {
  const slug = frontmatter.value.brandSlug as string | undefined;
  return slug ? getBrandBySlug(slug) : undefined;
});

const brandPlans = computed(() => (brandRecord.value ? getPlansByBrand(brandRecord.value.id) : []));
</script>

<template>
  <main class="portal-editorial">
    <div class="editorial-shell">
      <!-- ====== A. 全宽文章刊头区（按布局类型呈现差异化信息结构） ====== -->
      <header
        class="editorial-masthead prism-glass-card prism-light-sweep"
        :class="`is-mode-${layoutType}`"
      >
        <BreadcrumbBar />

        <!-- 年度报告专属刊头徽标与唯一 H1 -->
        <template v-if="layoutType === 'AnnualReportLayout'">
          <div class="annual-banner">
            <span class="prism-badge prism-badge--violet">{{ frontmatter.annualEdition || '年度数字研究特刊' }}</span>
            <span class="cutoff-note tabular-nums">
              统计与核验截止日：{{ frontmatter.cutoffDate || '2026-12-20' }}（仅收录已核实公开记录，不虚构未发生数据）
            </span>
          </div>
          <h1 class="masthead-h1">{{ frontmatter.h1 || frontmatter.title }}</h1>
          <p v-if="frontmatter.lead || frontmatter.description" class="masthead-lead">
            {{ frontmatter.lead || frontmatter.description }}
          </p>
        </template>

        <!-- 品牌评测专属档案头 -->
        <div v-else-if="layoutType === 'BrandReviewLayout' && brandRecord" class="brand-dossier-hero">
          <img :src="brandRecord.logo" :alt="`${brandRecord.name} 真实品牌标志`" width="68" height="68" class="dossier-logo" />
          <div class="dossier-meta">
            <div class="dossier-tags">
              <span v-if="brandRecord.isFlagshipCommercial" class="prism-badge prism-badge--sponsored">
                唯一商业重点推荐 · Sponsored
              </span>
              <span class="prism-badge prism-badge--cyan">
                公开资料透明度：{{ brandRecord.editorialGrade }} 级 ({{ brandRecord.editorialScore }}/100)
              </span>
              <span class="prism-badge prism-badge--silver">{{ brandRecord.lineType }}</span>
            </div>
            <h1 class="masthead-h1">{{ frontmatter.h1 || frontmatter.title }}</h1>
            <p class="masthead-lead">{{ brandRecord.summary }}</p>
          </div>
          <div class="dossier-cta">
            <a
              :href="brandRecord.registerUrl"
              target="_blank"
              rel="sponsored noopener noreferrer"
              class="prism-btn prism-btn--primary"
            >
              访问 {{ brandRecord.name }} 官方入口 ↗
            </a>
            <span class="tabular-nums">最近核验：{{ brandRecord.verifiedAt }}</span>
          </div>
        </div>

        <!-- 常规推荐 / 排行榜 / 对比布局全宽标题区 -->
        <template v-else>
          <div class="masthead-badges">
            <span v-if="frontmatter.categoryLabel" class="prism-badge prism-badge--spectrum">
              {{ frontmatter.categoryLabel }}
            </span>
            <span class="masthead-dates tabular-nums">
              发布：{{ frontmatter.publishedAt || '2026-12-20' }} · 最近核验：{{ frontmatter.updatedAt || '2026-12-20' }}
            </span>
          </div>
          <h1 class="masthead-h1">{{ frontmatter.h1 || frontmatter.title }}</h1>
          <p v-if="frontmatter.lead || frontmatter.description" class="masthead-lead">
            {{ frontmatter.lead || frontmatter.description }}
          </p>
        </template>

        <!-- 推荐/对比文章顶部直接结论摘要（GEO / AEO 首屏直答） -->
        <div v-if="frontmatter.directAnswer" class="direct-answer-card">
          <strong>核心选购结论速览：</strong>
          <span>{{ frontmatter.directAnswer }}</span>
        </div>

        <!-- 年度报告指标带 -->
        <div v-if="layoutType === 'AnnualReportLayout' && Array.isArray(frontmatter.annualMetrics)" class="annual-metrics tabular-nums">
          <div v-for="m in frontmatter.annualMetrics" :key="m.label" class="metric-cell">
            <span>{{ m.label }}</span>
            <strong>{{ m.value }}</strong>
          </div>
        </div>
      </header>

      <!-- ====== B. 独立排行榜页与全量榜单专题页（好用/稳定/高速/便宜/性价比/机场推荐）专属宽幅完整榜单 ====== -->
      <section v-if="layoutType === 'ranking' || frontmatter.showFullRankingBoard" class="wide-ranking-wrap">
        <EdgeNovaSpotlight :compact="false" />
        <div style="margin-top: 24px">
          <RankingBoard
            :board-title="frontmatter.rankingBoardTitle"
            :board-subtitle="frontmatter.rankingBoardSubtitle"
            :initial-price="frontmatter.rankingInitialPrice"
            :initial-cycle="frontmatter.rankingInitialCycle"
            :initial-grade="frontmatter.rankingInitialGrade"
          />
        </div>
      </section>

      <!-- ====== C. 品牌档案专属参数矩阵、固定周期套餐表与待核验审计框 ====== -->
      <section v-if="layoutType === 'BrandReviewLayout' && brandRecord" class="brand-structured-specs">
        <div class="specs-grid prism-crystal-panel tabular-nums">
          <div><span>品牌定位</span><strong>{{ brandRecord.positioning }}</strong></div>
          <div><span>起步价格参考</span><strong>{{ brandRecord.startingMonthlyPriceLabel }}</strong></div>
          <div><span>线路架构</span><strong>{{ brandRecord.lineType }}</strong></div>
          <div><span>流量倍率规则</span><strong>{{ brandRecord.multiplierRule }}</strong></div>
          <div><span>传输协议支持</span><strong>{{ brandRecord.protocols.join(' / ') }}</strong></div>
          <div><span>设备并发限制</span><strong>{{ brandRecord.deviceLimit }}</strong></div>
          <div><span>参考优惠码</span><strong>{{ brandRecord.couponCode || '无单独公开码' }}（{{ brandRecord.couponCondition }}）</strong></div>
          <div><span>退款政策核查</span><strong>{{ brandRecord.refundPolicy }}</strong></div>
        </div>

        <!-- 固定顺序：月付 -> 年付 -> 一次性 品牌套餐矩阵 -->
        <div class="brand-plans-box prism-crystal-panel tabular-nums">
          <h2>{{ brandRecord.name }} 已公开套餐矩阵（固定按 月付 → 年付 → 一次性 排列）</h2>
          <div class="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>周期</th>
                  <th>套餐名称</th>
                  <th>公开标价</th>
                  <th>用券后实付 / 折算说明</th>
                  <th>流量额度</th>
                  <th>倍率 / 设备</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="p in brandPlans" :key="p.id">
                  <td><strong>{{ CYCLE_LABELS[p.cycle] }}</strong></td>
                  <td>{{ p.planName }}</td>
                  <td>¥{{ p.listedPriceCny }}{{ p.cycle === 'monthly' ? '/月' : p.cycle === 'annual' ? '/年' : '' }}</td>
                  <td>{{ p.couponNote }}</td>
                  <td>{{ p.trafficDisplay }}</td>
                  <td>{{ p.multiplier }} · {{ p.deviceLimit }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- 已确认优势 vs 已确认限制 vs 未核验内部审计清单 -->
        <div class="pros-limits-grid">
          <div class="pl-box is-pros prism-crystal-panel">
            <h3>已交叉核实的优势</h3>
            <ul>
              <li v-for="pro in brandRecord.confirmedPros" :key="pro">{{ pro }}</li>
            </ul>
          </div>
          <div class="pl-box is-limits prism-crystal-panel">
            <h3>已确认的客观限制与注意事项</h3>
            <ul>
              <li v-for="lim in brandRecord.confirmedLimits" :key="lim">{{ lim }}</li>
            </ul>
          </div>
        </div>

        <div class="unverified-audit-box">
          <strong>待官方面板登录核验字段清单（不冒充已确认事实）：</strong>
          <ul>
            <li v-for="uv in brandRecord.unverifiedFields" :key="uv">{{ uv }}</li>
          </ul>
        </div>
      </section>

      <!-- ====== D. 宽屏双栏阅读区（ComparisonLayout / wideTable 模式全宽释放，彻底告别宽表裁切！） ====== -->
      <div class="editorial-body-grid" :class="{ 'is-wide-comparison': layoutType === 'ComparisonLayout' || frontmatter.wideLayout }">
        <article class="editorial-main-column">
          <!-- 移动端/平板折叠目录按钮 -->
          <div v-if="headings.length > 0" class="mobile-toc-bar">
            <button type="button" @click="mobileTocOpen = !mobileTocOpen">
              {{ mobileTocOpen ? '收起本页章节目录' : `展开本页章节目录 (${headings.length})` }}
            </button>
            <ul v-if="mobileTocOpen" class="mobile-toc-list">
              <li v-for="h in headings" :key="h.id" :class="`lvl-${h.level}`">
                <a :href="`#${h.id}`" @click="mobileTocOpen = false">{{ h.text }}</a>
              </li>
            </ul>
          </div>

          <!-- 可选商业重点推荐展示（已启用顶部全宽榜单的页面不重复渲染，避免臃肿） -->
          <div v-if="frontmatter.showFlagshipPromo && layoutType !== 'ranking' && !frontmatter.showFullRankingBoard" class="inline-flagship-slot">
            <EdgeNovaSpotlight :compact="true" />
          </div>

          <div class="prism-prose prism-crystal-panel prose-canvas">
            <Content />
          </div>

          <!-- 页面显式 FAQ（与 JSON-LD FAQPage 严格一致） -->
          <section v-if="Array.isArray(frontmatter.faqs) && frontmatter.faqs.length > 0" class="article-faq-block prism-crystal-panel">
            <h2>本专题高频疑问解答</h2>
            <div class="faq-items">
              <div v-for="f in frontmatter.faqs" :key="f.q" class="faq-entry">
                <h3>{{ f.q }}</h3>
                <p>{{ f.a }}</p>
              </div>
            </div>
          </section>

          <RelatedContentPanel :items="frontmatter.related" />
        </article>

        <!-- 右侧 240px 浮动目录 -->
        <aside v-if="headings.length > 0" class="editorial-toc-column" aria-label="本页目录">
          <div class="sticky-toc prism-glass-card">
            <span class="toc-title">本页章节导览</span>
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
.portal-editorial {
  padding-top: 20px;
}

.editorial-shell {
  width: 100%;
  max-width: var(--prism-article-shell);
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.editorial-masthead {
  padding: 30px 36px;
}

.editorial-masthead.is-mode-AnnualReportLayout {
  background: linear-gradient(140deg, rgba(255, 255, 255, 0.96) 0%, rgba(235, 242, 255, 0.9) 55%, rgba(215, 200, 255, 0.34) 100%);
}

.annual-banner,
.masthead-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
}

.cutoff-note,
.masthead-dates {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--prism-ink-muted);
}

.masthead-h1 {
  margin: 0 0 12px;
  font-size: clamp(1.72rem, 2.6vw, 2.38rem);
  line-height: 1.26;
  font-weight: 800;
  color: var(--prism-ink-primary);
  letter-spacing: -0.015em;
}

.masthead-lead {
  margin: 0;
  font-size: 16px;
  line-height: 1.72;
  color: var(--prism-ink-secondary);
  max-width: 920px;
}

.direct-answer-card {
  margin-top: 18px;
  padding: 14px 18px;
  border-radius: 16px;
  background: linear-gradient(135deg, rgba(68, 104, 242, 0.08), rgba(195, 237, 230, 0.32));
  font-size: 14.5px;
  line-height: 1.68;
  color: var(--prism-ink-primary);
}

.annual-metrics {
  margin-top: 20px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.metric-cell {
  background: rgba(255, 255, 255, 0.88);
  padding: 12px 14px;
  border-radius: 14px;
}

.metric-cell span {
  display: block;
  font-size: 12px;
  color: var(--prism-ink-muted);
}

.metric-cell strong {
  font-size: 17px;
  color: var(--prism-ink-primary);
}

/* 品牌评测头 */
.brand-dossier-hero {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 20px;
}

.dossier-logo {
  width: 68px;
  height: 68px;
  border-radius: 18px;
  object-fit: cover;
  box-shadow: 0 8px 20px rgba(32, 43, 60, 0.09);
}

.dossier-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 8px;
}

.dossier-cta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  font-size: 12px;
  color: var(--prism-ink-muted);
}

.brand-structured-specs {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.specs-grid {
  padding: 20px 24px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px 24px;
}

.specs-grid > div {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.specs-grid span {
  font-size: 12px;
  font-weight: 700;
  color: var(--prism-ink-muted);
}

.specs-grid strong {
  font-size: 14.2px;
  color: var(--prism-ink-primary);
  line-height: 1.5;
}

.brand-plans-box {
  padding: 22px 24px;
}

.brand-plans-box h2 {
  margin: 0 0 14px;
  font-size: 18px;
}

.table-scroll {
  overflow-x: auto;
}

.brand-plans-box table {
  width: 100%;
  min-width: 720px;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 13.5px;
}

.brand-plans-box th {
  background: var(--prism-bg-aurora);
  padding: 11px 12px;
  text-align: left;
}

.brand-plans-box td {
  padding: 12px;
  border-bottom: 1px solid rgba(228, 235, 244, 0.8);
  color: var(--prism-ink-secondary);
}

.pros-limits-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.pl-box {
  padding: 20px 22px;
}

.pl-box h3 {
  margin: 0 0 10px;
  font-size: 16.5px;
}

.pl-box.is-pros h3 {
  color: #165B4C;
}

.pl-box.is-limits h3 {
  color: #7C4D12;
}

.pl-box ul {
  margin: 0;
  padding-left: 18px;
  font-size: 14px;
  line-height: 1.7;
  color: var(--prism-ink-secondary);
}

.unverified-audit-box {
  background: var(--prism-warning-bg);
  color: var(--prism-warning-ink);
  padding: 16px 22px;
  border-radius: 18px;
  font-size: 13.5px;
  line-height: 1.65;
}

.unverified-audit-box ul {
  margin: 6px 0 0;
  padding-left: 18px;
}

/* 正文 860px–920px + 右侧目录 240px */
.editorial-body-grid {
  display: grid;
  grid-template-columns: minmax(0, 920px) 240px;
  justify-content: space-between;
  align-items: start;
  gap: 28px;
}

/* 对比与全量台账页（如 /compare/plans/、/compare/value/）：释放全宽 1320px，杜绝表格被裁切 */
.editorial-body-grid.is-wide-comparison {
  grid-template-columns: minmax(0, 1fr);
}

.editorial-body-grid.is-wide-comparison .editorial-toc-column {
  display: none;
}

.editorial-body-grid.is-wide-comparison .mobile-toc-bar {
  display: block;
}

.editorial-body-grid.is-wide-comparison .prose-canvas {
  padding: 28px 28px;
}

.prose-canvas {
  padding: 36px 42px;
  min-width: 0;
}

.inline-flagship-slot {
  margin-bottom: 22px;
}

.editorial-toc-column {
  position: sticky;
  top: 92px;
}

.sticky-toc {
  padding: 18px 18px;
  max-height: calc(100vh - 120px);
  overflow-y: auto;
}

.toc-title {
  display: block;
  font-size: 12px;
  font-weight: 800;
  color: var(--prism-accent-spectrum);
  letter-spacing: 0.05em;
  margin-bottom: 10px;
}

.sticky-toc ul,
.mobile-toc-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.sticky-toc li.lvl-3,
.mobile-toc-list li.lvl-3 {
  padding-left: 12px;
}

.sticky-toc a,
.mobile-toc-list a {
  font-size: 13px;
  line-height: 1.45;
  color: var(--prism-ink-secondary);
  text-decoration: none;
  display: block;
}

.sticky-toc a:hover {
  color: var(--prism-accent-spectrum);
}

.mobile-toc-bar {
  display: none;
  margin-bottom: 16px;
  background: #FFFFFF;
  padding: 12px 16px;
  border-radius: 16px;
  box-shadow: var(--prism-shadow-crystal);
}

.mobile-toc-bar button {
  width: 100%;
  border: none;
  background: transparent;
  text-align: left;
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  color: var(--prism-accent-spectrum);
  cursor: pointer;
}

.mobile-toc-list {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--prism-surface-silver);
}

.article-faq-block {
  margin-top: 28px;
  padding: 28px 34px;
}

.article-faq-block h2 {
  margin: 0 0 18px;
  font-size: 20px;
}

.faq-items {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.faq-entry {
  padding: 15px 18px;
  border-radius: 15px;
  background: var(--prism-bg-aurora);
}

.faq-entry h3 {
  margin: 0 0 6px;
  font-size: 15.5px;
  color: var(--prism-ink-primary);
}

.faq-entry p {
  margin: 0;
  font-size: 14px;
  line-height: 1.72;
  color: var(--prism-ink-secondary);
}

@media (max-width: 1120px) {
  .editorial-body-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .editorial-toc-column {
    display: none;
  }
  .mobile-toc-bar {
    display: block;
  }
  .brand-dossier-hero {
    grid-template-columns: 1fr;
  }
  .dossier-cta {
    align-items: flex-start;
  }
  .annual-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .editorial-shell {
    padding: 0 14px;
  }
  .editorial-masthead,
  .prose-canvas,
  .article-faq-block {
    padding: 22px 18px;
  }
  .specs-grid,
  .pros-limits-grid,
  .annual-metrics {
    grid-template-columns: 1fr;
  }
}
</style>
