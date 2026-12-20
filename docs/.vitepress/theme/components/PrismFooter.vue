<script setup lang="ts">
import { FOOTER_COLUMNS } from '../data/navigation';
import { RANKING_LAST_VERIFIED } from '../data/ranking';
</script>

<template>
  <footer class="prism-footer">
    <div class="prism-container">
      <!-- 透明化与商业披露声明带 -->
      <div class="prism-footer-disclosure">
        <div class="prism-disclosure-head">
          <span class="prism-badge prism-badge--cyan">客观核验与商业关系说明</span>
          <span class="prism-disclosure-date">最近全量核验：{{ RANKING_LAST_VERIFIED }}</span>
        </div>
        <p>
          本站（<strong>权威梯子推荐 · tizitj.cc</strong>）致力于通过公开价格参数、可复现核算公式与官方软件溯源建立理性选购参考。站内部分品牌注册链接（其中<strong>边缘节点</strong>为唯一商业重点推广展示位）包含推广邀请参数，所有商业链接均显式标注
          <code>rel="sponsored"</code> 并与 S/A/B 资料透明度评级严格分离。本站不伪造实时测速或保证任何服务永久解锁特定平台，网络工具请严格遵守所在地法律法规，仅用于合法跨境学术、研发与商业办公通信。
        </p>
      </div>

      <!-- 四栏语义化页脚导航 -->
      <div class="prism-footer-grid">
        <div class="prism-footer-brand">
          <a href="/" class="prism-footer-logo">
            <img src="/assets/brand/logo-horizontal-light.svg" alt="权威梯子推荐" width="210" height="44" loading="lazy" />
          </a>
          <p class="prism-footer-slogan">专业评测，理性选择，找到适合你的梯子。</p>
          <div class="prism-footer-pills">
            <span>正式域名：https://tizitj.cc/</span>
            <span>视觉系统：Prism Intelligence</span>
          </div>
        </div>

        <div v-for="col in FOOTER_COLUMNS" :key="col.title" class="prism-footer-col">
          <h3 class="prism-footer-title">{{ col.title }}</h3>
          <ul>
            <li v-for="link in col.links" :key="link.href + link.label">
              <a :href="link.href">{{ link.label }}</a>
            </li>
          </ul>
        </div>
      </div>

      <div class="prism-footer-bottom">
        <span>© 2026–2027 权威梯子推荐 (tizitj.cc) · 原创研究内容与光学棱镜视觉架构保留所有权利</span>
        <div class="prism-footer-meta-links">
          <a href="/about/">关于与纠错</a>
          <a href="/sitemap.xml">Sitemap</a>
          <a href="/rss.xml">RSS</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.prism-footer {
  margin-top: 72px;
  padding: 44px 0 36px;
  background: linear-gradient(180deg, rgba(228, 235, 244, 0.42) 0%, rgba(255, 255, 255, 0.94) 100%);
}

.prism-footer-disclosure {
  background: rgba(255, 255, 255, 0.86);
  border-radius: var(--prism-radius-panel);
  box-shadow: var(--prism-shadow-crystal);
  padding: 20px 24px;
  margin-bottom: 36px;
}

.prism-disclosure-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}

.prism-disclosure-date {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--prism-ink-muted);
}

.prism-footer-disclosure p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.75;
  color: var(--prism-ink-secondary);
}

.prism-footer-disclosure code {
  font-family: var(--prism-font-mono);
  font-size: 12px;
  background: var(--prism-surface-silver);
  padding: 1px 6px;
  border-radius: 5px;
}

.prism-footer-grid {
  display: grid;
  grid-template-columns: 1.35fr repeat(4, 1fr);
  gap: 28px;
  padding-bottom: 32px;
}

.prism-footer-slogan {
  margin: 12px 0 14px;
  font-size: 14.5px;
  color: var(--prism-ink-secondary);
  line-height: 1.6;
}

.prism-footer-pills {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12.5px;
  color: var(--prism-ink-muted);
}

.prism-footer-title {
  margin: 0 0 14px;
  font-size: 14.5px;
  font-weight: 700;
  color: var(--prism-ink-primary);
}

.prism-footer-col ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.prism-footer-col a {
  font-size: 13.5px;
  color: var(--prism-ink-secondary);
  text-decoration: none;
}

.prism-footer-col a:hover {
  color: var(--prism-accent-spectrum);
}

.prism-footer-bottom {
  padding-top: 20px;
  border-top: 1px solid rgba(165, 184, 250, 0.24);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  font-size: 12.5px;
  color: var(--prism-ink-muted);
}

.prism-footer-meta-links {
  display: flex;
  gap: 16px;
}

.prism-footer-meta-links a {
  color: var(--prism-ink-muted);
}

@media (max-width: 1024px) {
  .prism-footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .prism-footer-brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 540px) {
  .prism-footer-grid {
    grid-template-columns: 1fr;
  }
}
</style>
