<template>
  <main class="not-found-wrap prism-container">
    <div class="nf-card prism-glass-card prism-light-sweep">
      <span class="prism-badge prism-badge--spectrum">HTTP 404 · 页面不存在</span>
      <h1>未找到你访问的页面路径</h1>
      <p>该链接可能已变更或输入有误。你可以直接通过以下核心入口继续查阅已核实的品牌档案与技术指南：</p>
      <div class="nf-links">
        <a href="/" class="prism-btn prism-btn--primary">返回权威梯子推荐首页</a>
        <a href="/ranking/" class="prism-btn prism-btn--ghost">2026—2027 梯子推荐排行榜</a>
        <a href="/compare/plans/" class="prism-btn prism-btn--ghost">套餐价格横向对比</a>
        <a href="/clients/" class="prism-btn prism-btn--ghost">官方客户端中心</a>
      </div>
    </div>
  </main>
</template>

<style scoped>
.not-found-wrap {
  padding: 64px 20px 40px;
}
.nf-card {
  max-width: 680px;
  margin: 0 auto;
  padding: 40px 36px;
  text-align: center;
}
.nf-card h1 {
  margin: 14px 0 10px;
  font-size: 26px;
}
.nf-card p {
  margin: 0 0 24px;
  color: var(--prism-ink-secondary);
  line-height: 1.7;
}
.nf-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}
</style>
