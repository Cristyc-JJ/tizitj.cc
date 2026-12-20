<script setup lang="ts">
import { computed, ref } from 'vue';
import { AI_TOOLS } from '../data/ai-tools';
import { BRANDS } from '../data/brands';
import { CLIENTS } from '../data/clients';
import { RANKING_ENTRIES, RANKING_LAST_VERIFIED } from '../data/ranking';
import { SEARCH_INTENT_CLUSTERS } from '../data/search-intent-map';
import { handleMagneticMove, resetMagneticMove } from '../motion/directives';
import EdgeNovaSpotlight from './EdgeNovaSpotlight.vue';
import OpticalPrism from './OpticalPrism.vue';
import PlanComparisonMatrix from './tools/PlanComparisonMatrix.vue';
import VerificationTimeline from './tools/VerificationTimeline.vue';

const topRankingPreview = computed(() => RANKING_ENTRIES.slice(0, 6));

const faqCategories = [
  {
    key: 'pricing',
    label: '计费与年付折算',
    items: [
      {
        q: '为什么有些套餐写着“约 5.9 元/月”，点进去却是年付？',
        a: '这是选购梯子最核心的核算口径问题。例如边缘节点的 45GB/月年付特惠档，公开年付标价为 ¥89/年，使用 8 折优惠码 xk808 后年付实付总额约 ¥71.2/年，除以 12 个月折合月均约 ¥5.93/月。它属于年付用券后的月均折算价，并非按月扣费套餐。若希望真实按月付款，应选择 ¥15/月限时体验月付或标准月付档。',
        moreUrl: '/compare/annual-vs-monthly/'
      },
      {
        q: '首次购买梯子应该选月付、年付还是一次性不限时流量包？',
        a: '任何未经你本人所在城市宽带晚高峰（20:00–23:00）实测过的品牌，首单统一建议买最低门槛的真实月付（通常 ¥15–¥22/月）。确认连续两周连接稳定、分流正常后，高频日常主力可转年付，低频备用可配 200GB–600GB 一次性不限时流量包。',
        moreUrl: '/guide/pre-purchase-checklist/'
      }
    ]
  },
  {
    key: 'network',
    label: '专线与节点倍率',
    items: [
      {
        q: 'IPLC、IEPL 专线与普通公网中转梯子在实际体验上差在哪里？',
        a: '普通公网直连在晚高峰必须挤占运营商国际公网出口，极易出现高丢包；BGP 中转优化了国内跨网接入；而 IEPL 与 IPLC 跨境段走点对点内网/物理电路，绕开公网出口拥塞点，因此在晚高峰视频会议、AI 流式对话与 4K 缓冲时抖动显著更低。',
        moreUrl: '/network/iepl-iplc-bgp/'
      },
      {
        q: '什么是 1x 流量倍率？为什么同样 100GB 有的套餐很快用完？',
        a: '流量倍率是面板扣除账单流量的乘数。1x 倍率下下载 1GB 文件即扣 1GB；若部分低价套餐把主力专线设为 2x 或 3x 倍率，同样 100GB 标称配额实际只能跑 33GB–50GB 数据。对比性价比时务必核算“有效每 GB 成本”。',
        moreUrl: '/compare/100gb-real-cost/'
      }
    ]
  },
  {
    key: 'clients',
    label: '客户端与订阅',
    items: [
      {
        q: '下载 Clash Verge Rev、v2rayN 或小火箭如何避免下到带毒李鬼版？',
        a: '搜索引擎前排常出现仿冒“XX中文官网”。桌面与安卓开源客户端务必只从 GitHub 官方仓库 Releases 页面下载；iOS 端 Shadowrocket 与 Stash 仅在非中国大陆区 Apple App Store 官方上架（切勿在手机系统 iCloud 设置中登录陌生共享账号）。',
        moreUrl: '/clients/'
      },
      {
        q: '订阅链接导入失败或节点全部显示 Timeout 超时怎么排查？',
        a: '先检查电脑/手机系统时间是否开启自动同步（误差超 90 秒会导致 TLS/VMess 握手失败）；其次关闭正在运行的其他旧代理软件避免端口冲突，在客户端选择“不使用代理更新订阅”或切换备用订阅域名。',
        moreUrl: '/network/subscription-update-troubleshooting/'
      }
    ]
  },
  {
    key: 'ai',
    label: 'AI 工具连接',
    items: [
      {
        q: '为什么梯子已经连上且能打开外网，ChatGPT / Claude / Gemini 却提示地区不支持？',
        a: 'OpenAI、Anthropic 与 Google Gemini 官方支持地区均不包含中国香港。若客户端“自动选择延迟最低节点”默认选了香港节点，就会触发 403 或地区拦截。需在分流规则中将 AI 策略组单独锁定至美国、日本或新加坡节点。',
        moreUrl: '/ai/chatgpt-connection-troubleshooting/'
      },
      {
        q: '挂着梯子访问国内 DeepSeek 或打开 Microsoft Copilot 异常怎么处理？',
        a: 'DeepSeek 属于国内原生服务，误走海外代理绕路反而会变慢，应配置为 DIRECT 直连；而 Microsoft Copilot 常因默认规则把 bing.com 归入直连而被跳回 cn.bing.com，需将 copilot.microsoft.com 前置强制走美/日/新代理。',
        moreUrl: '/ai/browser-vs-client-network-config/'
      }
    ]
  }
];

const activeFaqTab = ref('pricing');
const currentFaqGroup = computed(() => faqCategories.find((c) => c.key === activeFaqTab.value)!);

const knowledgeSilos = [
  {
    code: 'GROUP B · 消费决策研究',
    title: '算清真实月均成本与隐藏计费规则',
    links: [
      { label: '新手首次购买必读与零基础避坑路线图', href: '/guide/beginner-first-buy/' },
      { label: '梯子优惠券与实际付款金额核算总表', href: '/compare/coupon-calculation-guide/' },
      { label: '同样每月 100GB，为何实际使用成本不同', href: '/compare/100gb-real-cost/' },
      { label: '梯子年付优惠是否真比月付划算（回本阈值）', href: '/compare/annual-vs-monthly/' },
      { label: '如何根据真实月流量选择梯子套餐', href: '/compare/monthly-traffic-estimation/' },
      { label: '低价梯子套餐中容易忽略的计费条件', href: '/compare/low-price-traps/' },
      { label: '套餐到期、续费叠加与流量重置规则', href: '/compare/renewal-reset-rules/' },
      { label: '多设备用户购买前必须核实的并发规则', href: '/compare/multi-device-rules/' }
    ]
  },
  {
    code: 'GROUP C · 节点与线路研究',
    title: '穿透带宽噱头，理解跨境网络物理瓶颈',
    links: [
      { label: '梯子节点数量多是否代表体验更好', href: '/network/node-count-myth/' },
      { label: 'IEPL、IPLC 与普通中转线路的架构区别', href: '/network/iepl-iplc-bgp/' },
      { label: '连接速度为什么不能只看标称带宽', href: '/network/bandwidth-vs-speed/' },
      { label: '晚高峰网络体验受哪些链路因素影响', href: '/network/peak-hour-factors/' },
      { label: '延迟、抖动、丢包与吞吐量如何协同理解', href: '/network/latency-jitter-loss/' },
      { label: '住宅 IP 与机房 IP 的实际区别与核查', href: '/network/residential-vs-datacenter-ip/' }
    ]
  },
  {
    code: 'GROUP D · 客户端与分流机制',
    title: '正版开源工具部署、内核映射与本地排障',
    links: [
      { label: 'Clash Verge Rev 官方安装与 Mihomo 指南', href: '/clients/clash-verge-rev/' },
      { label: 'Shadowrocket 官方获取与分流订阅指南', href: '/clients/shadowrocket/' },
      { label: 'v2rayN 双内核切换与 Windows 完整说明', href: '/clients/v2rayn/' },
      { label: '系统代理与虚拟网卡 TUN 模式的底层区别', href: '/network/system-proxy-vs-tun/' },
      { label: '梯子订阅更新失败的 7 类原因与排查流程', href: '/network/subscription-update-troubleshooting/' },
      { label: '分流规则、Fake-IP DNS 与连接异常关系', href: '/network/rules-dns-troubleshooting/' }
    ]
  },
  {
    code: 'GROUP E · AI 网络连接专题',
    title: '解决大模型地区策略、长连接断流与终端走线',
    links: [
      { label: 'ChatGPT 网络连接异常与 403 排查思路', href: '/ai/chatgpt-connection-troubleshooting/' },
      { label: 'Gemini 与 Google AI Studio 官方使用要求', href: '/ai/gemini-ai-studio-requirements/' },
      { label: 'Claude 访问条件、风控诱因与固定出口建议', href: '/ai/claude-access-account-guide/' },
      { label: 'AI 连接正常但首字响应缓慢的网络层原因', href: '/ai/slow-response-diagnosis/' },
      { label: '浏览器 DoH/QUIC 与代理客户端配置差异', href: '/ai/browser-vs-client-network-config/' },
      { label: '八大主流 AI 工具网络连接需求横向比较', href: '/ai/ai-tools-network-comparison/' }
    ]
  }
];
</script>

<template>
  <main class="portal-home">
    <!-- ========== 第二部分：光学棱镜非对称主视觉（Hero） ========== -->
    <section class="hero-section prism-container">
      <div class="hero-glass-shell prism-glass-card prism-light-sweep">
        <div class="hero-copy">
          <div class="hero-kicker-row">
            <span class="prism-badge prism-badge--spectrum">2026 年度总结 / 2027 选购前瞻</span>
            <span class="hero-verify-pill tabular-nums">资料核验基准：{{ RANKING_LAST_VERIFIED }}</span>
          </div>

          <h1 class="hero-h1">梯子推荐排行榜：2026 年度总结与 2027 好用梯子选购指南</h1>

          <p class="hero-subtitle">
            汇总梯子品牌、套餐价格、节点线路和客户端资料，通过专业的选购标准与可追溯的信息来源，帮助用户找到适合自身需求的梯子。
          </p>

          <div class="hero-cta-bar">
            <a
              href="/ranking/"
              class="prism-btn prism-btn--primary hero-primary-cta"
              @mousemove="handleMagneticMove"
              @mouseleave="resetMagneticMove"
            >
              <span>探索 2026—2027 梯子推荐榜</span>
              <span aria-hidden="true">→</span>
            </a>
            <a href="/compare/value/" class="prism-btn prism-btn--ghost">
              套餐月均与倍率成本计算器
            </a>
          </div>

          <!-- 关键客观事实指标（非虚构测速数字） -->
          <dl class="hero-facts tabular-nums">
            <div>
              <dt>收录独立品牌档案</dt>
              <dd>12 家</dd>
            </div>
            <div>
              <dt>官方客户端与内核</dt>
              <dd>10 款正版溯源</dd>
            </div>
            <div>
              <dt>深度决策与技术研究</dt>
              <dd>40 篇原创专题</dd>
            </div>
            <div>
              <dt>评级准则</dt>
              <dd>商业与客观评分分离</dd>
            </div>
          </dl>
        </div>

        <div class="hero-visual">
          <OpticalPrism />
        </div>
      </div>
    </section>

    <!-- ========== 第三部分：梯子推荐总榜 & 第四部分：边缘节点旗舰推荐（首屏紧接非对称双栏，免翻多屏直达） ========== -->
    <section class="first-fold-showcase prism-container prism-reveal" aria-label="梯子推荐总榜与重点推荐品牌">
      <div class="showcase-split">
        <!-- 左栏（62%）：横向结构化推荐总榜直出 -->
        <div class="quick-rank-panel prism-crystal-panel">
          <div class="section-head-compact">
            <div>
              <span class="eyebrow">DIRECT RANKING OVERVIEW</span>
              <h2>梯子推荐总榜（核心样本速览）</h2>
            </div>
            <a href="/ranking/" class="text-arrow-link">进入完整 12 家筛选总榜 →</a>
          </div>

          <div class="quick-rank-table-wrap">
            <table class="quick-rank-table tabular-nums">
              <thead>
                <tr>
                  <th>序</th>
                  <th>品牌</th>
                  <th>起步月付 / 代表方案</th>
                  <th>线路与倍率</th>
                  <th>资料评级</th>
                  <th>详情</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="row in topRankingPreview"
                  :key="row.brand.id"
                  :class="{ 'is-top-sponsored': row.brand.isFlagshipCommercial }"
                >
                  <td class="num-cell">{{ String(row.displayRank).padStart(2, '0') }}</td>
                  <td>
                    <div class="mini-brand">
                      <img :src="row.brand.logo" :alt="row.brand.name" width="28" height="28" loading="lazy" />
                      <a :href="`/reviews/${row.brand.slug}/`">{{ row.brand.name }}</a>
                      <span v-if="row.brand.isFlagshipCommercial" class="mini-spon">重点推荐</span>
                    </div>
                  </td>
                  <td>{{ row.primaryMonthlyText }}</td>
                  <td>{{ row.brand.lineCategory }} · {{ row.brand.multiplierRule.slice(0, 10) }}</td>
                  <td>
                    <span class="mini-grade" :class="`is-${row.brand.editorialGrade}`">
                      {{ row.brand.editorialGrade }} 级 ({{ row.brand.editorialScore }})
                    </span>
                  </td>
                  <td>
                    <a :href="`/reviews/${row.brand.slug}/`" class="mini-link">品牌档案</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p class="quick-rank-footnote">
            注：列表顺序用于固定档案检索展示；边缘节点为唯一商业重点推广位，S/A/B 等级严格按公开参数透明度独立核定，不含任何编造测速指标。
          </p>
        </div>

        <!-- 右栏（38%）：边缘节点紧凑光学玻璃重点卡 -->
        <EdgeNovaSpotlight :compact="true" />
      </div>

      <!-- 第四部分延展：边缘节点三周期（月付 -> 年付 -> 一次性）完整宽幅透明陈列条 -->
      <div class="flagship-wide-strip">
        <EdgeNovaSpotlight :compact="false" />
      </div>
    </section>

    <!-- ========== 第五部分：2026 年度总结与 2027 前瞻双专题（数字杂志封面构图） ========== -->
    <section class="annual-covers-section prism-container prism-reveal" aria-label="2026年度总结与2027前瞻专题">
      <div class="magazine-grid">
        <a href="/annual/2026/" class="mag-cover mag-2026 prism-floating-brand">
          <div class="mag-top">
            <span class="mag-issue tabular-nums">ANNUAL MONOGRAPH · 2026</span>
            <span class="prism-badge prism-badge--spectrum">统计截止 2026-12-20</span>
          </div>
          <div class="mag-year tabular-nums">2026</div>
          <h2>2026 年度梯子总结：价格分层、专线普及与购买风险实录</h2>
          <p>
            系统梳理 2026 年 ¥15 单月试错带、¥89–¥96 百元轻量年付带与一次性按量包的真实格局，复盘 Mihomo / sing-box 客户端生态演进与常见计费争议。
          </p>
          <div class="mag-tags">
            <span>品牌资料复盘</span>
            <span>四大价格带</span>
            <span>客户端兼容性</span>
            <span>年度风险总结</span>
          </div>
          <span class="mag-cta">阅读 2026 年度报告 →</span>
        </a>

        <a href="/annual/2027/" class="mag-cover mag-2027 prism-floating-brand">
          <div class="mag-top">
            <span class="mag-issue tabular-nums">STRATEGIC OUTLOOK · 2027</span>
            <span class="prism-badge prism-badge--violet">跨年选购规划</span>
          </div>
          <div class="mag-year tabular-nums">2027</div>
          <h2>2027 梯子推荐前瞻：不同预算组合、现代协议与 AI 网络选线指南</h2>
          <p>
            面向 2027 年远程协作与高频 AI Agent 长连接场景，建立三档理性预算分配模型（月付验证 + 轻量主力 + 按量容灾），解析 VLESS / Hysteria2 选型要点。
          </p>
          <div class="mag-tags">
            <span>三档预算模型</span>
            <span>月付与年付规划</span>
            <span>AI 节点要求</span>
            <span>风险识别清单</span>
          </div>
          <span class="mag-cta">查阅 2027 选购前瞻 →</span>
        </a>
      </div>
    </section>

    <!-- ========== 第六部分：按选购需求分类（横向编辑式需求分诊台，拒绝普通三列卡片） ========== -->
    <section class="intent-router-section prism-container prism-reveal" aria-label="按选购需求分类">
      <div class="section-header">
        <div>
          <span class="eyebrow">DECISION ROUTING MATRIX</span>
          <h2>按真实选购需求与使用场景分类</h2>
        </div>
        <p>不同预算、终端环境与目标应用对应的最优计费周期完全不同，直接从你的核心痛点切入：</p>
      </div>

      <div class="intent-rows">
        <div v-for="cluster in SEARCH_INTENT_CLUSTERS" :key="cluster.id" class="intent-strip prism-crystal-panel">
          <div class="intent-left">
            <span class="prism-badge prism-badge--silver">{{ cluster.badge }}</span>
            <h3>
              <a :href="cluster.primaryUrl">{{ cluster.title }}</a>
            </h3>
            <p>{{ cluster.userQuestion }}</p>
          </div>
          <div class="intent-middle">
            <span class="metric-label">核心核查指标</span>
            <strong>{{ cluster.decisionMetric }}</strong>
          </div>
          <div class="intent-right">
            <a :href="cluster.primaryUrl" class="prism-btn prism-btn--primary prism-btn--sm">
              {{ cluster.primaryLabel }} →
            </a>
            <div class="intent-sublinks">
              <a v-for="sub in cluster.supportingLinks" :key="sub.url" :href="sub.url">{{ sub.label }}</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========== 第七部分：12 家品牌资料库（双列高密度档案墙） ========== -->
    <section class="brand-vault-section prism-container prism-reveal" aria-label="12 家品牌资料库">
      <div class="section-header">
        <div>
          <span class="eyebrow">VERIFIED BRAND DOSSIERS</span>
          <h2>12 家梯子品牌完整资料档案库</h2>
        </div>
        <a href="/reviews/" class="text-arrow-link">查看核验时间轴与未确认字段清单 →</a>
      </div>

      <div class="dossier-wall">
        <article
          v-for="b in BRANDS"
          :key="b.id"
          class="dossier-tile prism-crystal-panel prism-floating-brand"
          :class="{ 'is-featured-tile': b.isFlagshipCommercial }"
        >
          <div class="tile-top">
            <img :src="b.logo" :alt="`${b.name} 真实 Logo`" width="42" height="42" loading="lazy" class="tile-logo" />
            <div class="tile-heading">
              <div class="tile-title-row">
                <a :href="`/reviews/${b.slug}/`" class="tile-name">{{ b.name }}</a>
                <span v-if="b.isFlagshipCommercial" class="prism-badge prism-badge--sponsored">主推</span>
                <span class="tile-grade tabular-nums">{{ b.editorialGrade }} 级</span>
              </div>
              <span class="tile-line">{{ b.lineType }}</span>
            </div>
            <div class="tile-price tabular-nums">
              <strong>¥{{ b.lowestMonthlyEntryCny }}</strong>
              <small>/月起</small>
            </div>
          </div>

          <p class="tile-summary">{{ b.positioning }}。{{ b.trafficSummary }}。</p>

          <div class="tile-footer tabular-nums">
            <span class="tile-coupon">{{ b.couponCode ? `参考码 ${b.couponCode}` : '官网直享标价' }}</span>
            <span class="tile-protocols">{{ b.protocols.join(' / ') }}</span>
            <div class="tile-links">
              <a :href="`/reviews/${b.slug}/`">深度档案</a>
              <a :href="b.registerUrl" target="_blank" rel="sponsored noopener noreferrer">入口 ↗</a>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- ========== 第八部分：套餐价格比较（全宽横向对比矩阵，严格按月付 -> 年付 -> 一次性排序） ========== -->
    <section class="home-plans-section prism-container prism-reveal" aria-label="套餐价格比较">
      <div class="section-header">
        <div>
          <span class="eyebrow">MULTI-CYCLE PRICING LEDGER</span>
          <h2>梯子套餐价格横向比较（月付 → 年付 → 一次性固定顺序）</h2>
        </div>
        <a href="/compare/plans/" class="text-arrow-link">打开全量套餐表与成本计算器 →</a>
      </div>
      <PlanComparisonMatrix :limit="12" />
    </section>

    <!-- ========== 第九部分：深度评测与技术科普（左主推长文提要 + 右双栏编辑精选） ========== -->
    <section class="editorial-picks-section prism-container prism-reveal" aria-label="深度评测与技术科普">
      <div class="section-header">
        <div>
          <span class="eyebrow">EDITORIAL RESEARCH &amp; ENGINEERING</span>
          <h2>深度评测与跨境网络技术研究</h2>
        </div>
        <a href="/network/" class="text-arrow-link">浏览全部网络技术百科 →</a>
      </div>

      <div class="editorial-asymmetric">
        <article class="lead-feature prism-glass-card prism-light-sweep">
          <span class="prism-badge prism-badge--spectrum">核心支柱长文 · 选购方法论</span>
          <h3>
            <a href="/guide/complete-selection-guide/">梯子推荐完整指南：如何从真实月流量、倍率公式与专线架构选出适合自己的服务</a>
          </h3>
          <p>
            抛弃只看“峰值测速截图”与“节点总数”的常见误区，建立一套普通人也能在 10 分钟内独立复核的五步决策框架：拆解有效每 GB 成本公式、年付盈亏平衡月数、IEPL/IPLC 晚高峰抗抖动机理以及多端客户端安全分流方案。
          </p>
          <ul class="lead-highlights">
            <li>原创资产 01：有效每 GB 流量成本与倍率损耗修正公式</li>
            <li>原创资产 02：四类典型用户（轻办公 / AI 开发者 / 4K 影音 / 家庭多端）预算配置单</li>
            <li>原创资产 03：本地宽带平峰与晚高峰双时段可复现测试表</li>
          </ul>
          <div class="lead-footer">
            <a href="/guide/complete-selection-guide/" class="prism-btn prism-btn--primary prism-btn--sm">阅读完整支柱指南 →</a>
            <a href="/guide/how-to-evaluate-rankings/" class="prism-btn prism-btn--ghost prism-btn--sm">如何判断推荐榜可信度</a>
          </div>
        </article>

        <div class="secondary-picks">
          <a href="/compare/100gb-real-cost/" class="pick-row prism-crystal-panel prism-floating-brand">
            <span class="pick-cat">消费核算</span>
            <strong>同样标称每月 100GB，为什么实际使用成本相差三倍以上？</strong>
            <p>定量拆解 1x 与高倍率节点、账单日重置与月末清零损耗对真实支出的影响。</p>
          </a>
          <a href="/network/iepl-iplc-bgp/" class="pick-row prism-crystal-panel prism-floating-brand">
            <span class="pick-cat">线路架构</span>
            <strong>IEPL、IPLC 与普通公网/BGP 中转线路的底层区别与选线建议</strong>
            <p>通过跨境四跳拓扑图看懂晚高峰 20:00–23:00 丢包发生在哪一段链路。</p>
          </a>
          <a href="/network/system-proxy-vs-tun/" class="pick-row prism-crystal-panel prism-floating-brand">
            <span class="pick-cat">客户端原理</span>
            <strong>系统代理（System Proxy）与虚拟网卡（TUN 模式）的应用接管差异</strong>
            <p>解决浏览器能正常联网，但终端命令行、IDE 插件或桌面客户端无法连接的核心症结。</p>
          </a>
          <a href="/airport/" class="pick-row prism-crystal-panel prism-floating-brand">
            <span class="pick-cat">产品辨析</span>
            <strong>机场推荐与梯子推荐的产品类型区别：专线订阅制 vs 一体式商业 VPN</strong>
            <p>从分流精度、协议演进、多端共享与隐私边界 10 个维度客观对比两类形态。</p>
          </a>
        </div>
      </div>
    </section>

    <!-- ========== 第十部分：官方客户端中心（应用商店式圆润图标陈列架） ========== -->
    <section class="app-shelf-section prism-container prism-reveal" aria-label="官方客户端中心">
      <div class="shelf-shell prism-glass-card">
        <div class="section-header">
          <div>
            <span class="eyebrow">OFFICIAL CLIENT &amp; CORE DIRECTORY</span>
            <h2>官方代理客户端与底层内核中心</h2>
          </div>
          <a href="/clients/" class="text-arrow-link">全部 10 款官方仓库与安装教程 →</a>
        </div>

        <div class="app-dock-grid">
          <a
            v-for="client in CLIENTS"
            :key="client.id"
            :href="client.tutorialPath"
            class="app-tile prism-floating-brand"
          >
            <div class="app-icon-box">
              <img :src="client.logo" :alt="`${client.name} 官方真实图标`" width="56" height="56" loading="lazy" />
            </div>
            <strong class="app-name">{{ client.name }}</strong>
            <span class="app-kind" :class="`is-${client.kind}`">{{ client.kindLabel }}</span>
            <span class="app-os">{{ client.platforms.slice(0, 3).join(' / ') }}</span>
          </a>
        </div>
      </div>
    </section>

    <!-- ========== 第十一部分：AI 工具中心（品牌晶体图标入口带） ========== -->
    <section class="ai-strip-section prism-container prism-reveal" aria-label="官方 AI 工具与网络知识中心">
      <div class="section-header">
        <div>
          <span class="eyebrow">AI CONNECTIVITY &amp; ROUTING HUB</span>
          <h2>官方 AI 工具中心与网络连接排障</h2>
        </div>
        <a href="/ai/" class="text-arrow-link">查看 8 大 AI 平台分流域名与地区要求 →</a>
      </div>

      <div class="ai-brand-grid">
        <article v-for="ai in AI_TOOLS" :key="ai.id" class="ai-entry prism-crystal-panel prism-floating-brand">
          <div class="ai-entry-top">
            <div class="ai-logo-slot">
              <img :src="ai.logo" :alt="`${ai.name} 官方品牌标志`" width="38" height="38" loading="lazy" />
            </div>
            <div>
              <h3>{{ ai.name }}</h3>
              <span>{{ ai.vendor }} · {{ ai.category }}</span>
            </div>
          </div>
          <p class="ai-net-tip">{{ ai.regionAndAccountRules }}</p>
          <div class="ai-entry-actions">
            <a :href="ai.relatedGuidePath" class="ai-guide-link">连接与排障指南</a>
            <a :href="ai.officialUrl" target="_blank" rel="noopener noreferrer" class="ai-official-link">官方网站 ↗</a>
          </div>
        </article>
      </div>
    </section>

    <!-- ========== 第十二部分：梯子选购知识库（四象限结构化知识图谱） ========== -->
    <section class="knowledge-map-section prism-container prism-reveal" aria-label="梯子选购知识库">
      <div class="section-header">
        <div>
          <span class="eyebrow">STRUCTURED KNOWLEDGE BASE</span>
          <h2>梯子选购与网络工程知识库</h2>
        </div>
        <a href="/guide/pre-purchase-checklist/" class="text-arrow-link">打开购买前 8 项交互检查清单 →</a>
      </div>

      <div class="silo-quadrants">
        <div v-for="silo in knowledgeSilos" :key="silo.code" class="silo-box prism-crystal-panel">
          <span class="silo-code">{{ silo.code }}</span>
          <h3>{{ silo.title }}</h3>
          <ul>
            <li v-for="lnk in silo.links" :key="lnk.href">
              <a :href="lnk.href">{{ lnk.label }}</a>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ========== 第十三部分：常见问题（左分类切换 + 右问答面板） ========== -->
    <section class="home-faq-section prism-container prism-reveal" aria-label="常见问题">
      <div class="faq-split prism-glass-card">
        <div class="faq-nav-col">
          <span class="eyebrow">CATEGORIZED FAQ</span>
          <h2>选购与使用高频疑问直答</h2>
          <p>按计费口径、专线倍率、正版客户端与 AI 访问四大维度分类，拒绝模棱两可的套话：</p>
          <div class="faq-cat-buttons">
            <button
              v-for="cat in faqCategories"
              :key="cat.key"
              type="button"
              :class="{ 'is-active': activeFaqTab === cat.key }"
              @click="activeFaqTab = cat.key"
            >
              {{ cat.label }}
            </button>
          </div>
          <a href="/faq/" class="faq-all-link">进入完整分类问题库 →</a>
        </div>

        <div class="faq-list-col">
          <article v-for="f in currentFaqGroup.items" :key="f.q" class="faq-qa-card">
            <h3>{{ f.q }}</h3>
            <p>{{ f.a }}</p>
            <a :href="f.moreUrl" class="faq-deep-link">阅读完整专题解析 →</a>
          </article>
        </div>
      </div>
    </section>

    <!-- ========== 第十四部分：编辑标准与资料更新记录 ========== -->
    <section class="home-audit-section prism-container prism-reveal" aria-label="编辑标准与资料更新记录">
      <VerificationTimeline />
    </section>
  </main>
</template>

<style scoped>
.portal-home {
  display: flex;
  flex-direction: column;
  gap: 54px;
  padding-top: 18px;
}

.eyebrow {
  display: block;
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: var(--prism-accent-spectrum);
  margin-bottom: 5px;
}

.section-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
}

.section-header h2,
.section-head-compact h2 {
  margin: 0;
  font-size: clamp(1.42rem, 2vw, 1.85rem);
  color: var(--prism-ink-primary);
  letter-spacing: -0.01em;
}

.section-header > p {
  margin: 0;
  font-size: 14px;
  color: var(--prism-ink-secondary);
}

.text-arrow-link {
  font-size: 14px;
  font-weight: 700;
  color: var(--prism-accent-spectrum);
  text-decoration: none;
  white-space: nowrap;
}

/* === 02. Hero 光学棱镜主视觉 === */
.hero-glass-shell {
  display: grid;
  grid-template-columns: 1.18fr 0.82fr;
  align-items: center;
  gap: 28px;
  padding: 40px 44px;
  border-radius: var(--prism-radius-hero);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.94) 0%, rgba(247, 249, 252, 0.88) 58%, rgba(228, 235, 244, 0.65) 100%);
}

.hero-kicker-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.hero-verify-pill {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--prism-ink-muted);
}

.hero-h1 {
  margin: 0 0 16px;
  font-size: clamp(1.92rem, 3.05vw, 2.75rem);
  line-height: 1.22;
  font-weight: 800;
  color: var(--prism-ink-primary);
  letter-spacing: -0.02em;
}

.hero-subtitle {
  margin: 0 0 26px;
  font-size: 16.5px;
  line-height: 1.75;
  color: var(--prism-ink-secondary);
  max-width: 640px;
}

.hero-cta-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 28px;
}

.hero-primary-cta {
  padding: 14px 30px;
  font-size: 15.5px;
}

.hero-facts {
  margin: 0;
  padding-top: 20px;
  border-top: 1px solid rgba(165, 184, 250, 0.24);
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.hero-facts dt {
  font-size: 12px;
  color: var(--prism-ink-muted);
  margin-bottom: 3px;
}

.hero-facts dd {
  margin: 0;
  font-size: 15.5px;
  font-weight: 800;
  color: var(--prism-ink-primary);
}

/* === 03 & 04. 首屏紧接推荐总榜 + 边缘节点双栏 === */
.first-fold-showcase {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.showcase-split {
  display: grid;
  grid-template-columns: minmax(0, 1.62fr) minmax(0, 1fr);
  gap: 20px;
  align-items: stretch;
}

.quick-rank-panel {
  padding: 24px 26px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
  max-width: 100%;
}

.section-head-compact {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 16px;
}

.quick-rank-table-wrap {
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.quick-rank-table {
  width: 100%;
  min-width: 620px;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 13.5px;
}

.quick-rank-table th {
  text-align: left;
  padding: 10px 10px;
  background: var(--prism-bg-aurora);
  color: var(--prism-ink-muted);
  font-size: 12px;
  font-weight: 700;
}

.quick-rank-table td {
  padding: 12px 10px;
  border-bottom: 1px solid rgba(228, 235, 244, 0.85);
  color: var(--prism-ink-secondary);
}

.quick-rank-table tr.is-top-sponsored td {
  background: rgba(240, 245, 255, 0.72);
}

.num-cell {
  font-weight: 800;
  color: var(--prism-ink-muted);
}

.mini-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.mini-brand img {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  object-fit: cover;
}

.mini-brand a {
  font-weight: 800;
  color: var(--prism-ink-primary);
  text-decoration: none;
  white-space: nowrap;
}

.mini-spon {
  font-size: 10.5px;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: 99px;
  background: rgba(68, 104, 242, 0.14);
  color: var(--prism-accent-spectrum);
  white-space: nowrap;
}

.mini-grade {
  font-size: 12px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 99px;
  background: var(--prism-bg-aurora);
  white-space: nowrap;
  display: inline-block;
}

.mini-grade.is-S {
  background: rgba(68, 104, 242, 0.1);
  color: var(--prism-accent-spectrum);
}

.mini-grade.is-A {
  background: rgba(195, 237, 230, 0.5);
  color: #14584C;
}

.mini-link {
  font-weight: 700;
  font-size: 12.5px;
  white-space: nowrap;
}

.quick-rank-footnote {
  margin: 14px 0 0;
  font-size: 12px;
  color: var(--prism-ink-muted);
  line-height: 1.55;
}

/* === 05. 2026 & 2027 数字杂志双封面 === */
.magazine-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
}

.mag-cover {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 32px 34px;
  border-radius: 28px;
  text-decoration: none;
  box-shadow: var(--prism-shadow-crystal);
  overflow: hidden;
}

.mag-2026 {
  background: linear-gradient(145deg, #FFFFFF 0%, #EFF4FD 60%, rgba(195, 237, 230, 0.42) 100%);
}

.mag-2027 {
  background: linear-gradient(145deg, #FFFFFF 0%, #F4F0FF 55%, rgba(215, 200, 255, 0.46) 100%);
}

.mag-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.mag-issue {
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: var(--prism-ink-muted);
}

.mag-year {
  font-size: 54px;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.03em;
  color: var(--prism-accent-spectrum);
  margin-bottom: 10px;
}

.mag-2027 .mag-year {
  color: #553FB8;
}

.mag-cover h2 {
  margin: 0 0 12px;
  font-size: 21px;
  line-height: 1.38;
  color: var(--prism-ink-primary);
}

.mag-cover p {
  margin: 0 0 18px;
  font-size: 14px;
  line-height: 1.7;
  color: var(--prism-ink-secondary);
}

.mag-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.mag-tags span {
  background: rgba(255, 255, 255, 0.84);
  padding: 4px 11px;
  border-radius: 99px;
  font-size: 12px;
  font-weight: 600;
  color: var(--prism-ink-secondary);
}

.mag-cta {
  margin-top: auto;
  font-size: 14.5px;
  font-weight: 800;
  color: var(--prism-accent-spectrum);
}

/* === 06. 横向选购需求分诊台 === */
.intent-rows {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.intent-strip {
  display: grid;
  grid-template-columns: 1.4fr 0.9fr 1.1fr;
  align-items: center;
  gap: 20px;
  padding: 18px 24px;
  border-radius: 20px;
}

.intent-left h3 {
  margin: 7px 0 5px;
  font-size: 17px;
}

.intent-left h3 a {
  color: var(--prism-ink-primary);
  text-decoration: none;
}

.intent-left h3 a:hover {
  color: var(--prism-accent-spectrum);
}

.intent-left p {
  margin: 0;
  font-size: 13.5px;
  color: var(--prism-ink-secondary);
}

.intent-middle {
  background: var(--prism-bg-aurora);
  padding: 12px 15px;
  border-radius: 14px;
}

.metric-label {
  display: block;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--prism-ink-muted);
  margin-bottom: 3px;
}

.intent-middle strong {
  font-size: 13.5px;
  color: var(--prism-ink-primary);
}

.intent-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}

.intent-sublinks {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10px;
  font-size: 12.2px;
}

/* === 07. 12 家品牌资料墙（双列高信息密度横向卡） === */
.dossier-wall {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.dossier-tile {
  padding: 18px 20px;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dossier-tile.is-featured-tile {
  background: linear-gradient(135deg, #FFFFFF 0%, rgba(240, 245, 255, 0.92) 100%);
}

.tile-top {
  display: flex;
  align-items: center;
  gap: 12px;
}

.tile-logo {
  width: 42px;
  height: 42px;
  border-radius: 11px;
  object-fit: cover;
  flex-shrink: 0;
}

.tile-heading {
  flex: 1;
  min-width: 0;
}

.tile-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.tile-name {
  font-size: 16.5px;
  font-weight: 800;
  color: var(--prism-ink-primary);
  text-decoration: none;
}

.tile-grade {
  font-size: 11.5px;
  font-weight: 700;
  padding: 1px 8px;
  border-radius: 99px;
  background: var(--prism-bg-aurora);
  color: var(--prism-accent-spectrum);
}

.tile-line {
  font-size: 12px;
  color: var(--prism-ink-muted);
}

.tile-price {
  text-align: right;
  flex-shrink: 0;
}

.tile-price strong {
  font-size: 20px;
  font-weight: 800;
  color: var(--prism-ink-primary);
}

.tile-price small {
  font-size: 12px;
  color: var(--prism-ink-muted);
}

.tile-summary {
  margin: 0;
  font-size: 13.2px;
  line-height: 1.58;
  color: var(--prism-ink-secondary);
}

.tile-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid rgba(228, 235, 244, 0.78);
  font-size: 12px;
}

.tile-coupon {
  font-weight: 700;
  color: #482F8A;
  background: rgba(215, 200, 255, 0.34);
  padding: 2px 8px;
  border-radius: 99px;
}

.tile-protocols {
  color: var(--prism-ink-muted);
}

.tile-links {
  display: flex;
  gap: 12px;
  font-weight: 700;
}

/* === 09. 编辑精选左大右列版式 === */
.editorial-asymmetric {
  display: grid;
  grid-template-columns: 1.08fr 1fr;
  gap: 20px;
}

.lead-feature {
  padding: 30px 32px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.lead-feature h3 {
  margin: 4px 0 0;
  font-size: 22px;
  line-height: 1.38;
}

.lead-feature h3 a {
  color: var(--prism-ink-primary);
  text-decoration: none;
}

.lead-feature p {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--prism-ink-secondary);
}

.lead-highlights {
  margin: 0;
  padding-left: 18px;
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--prism-ink-primary);
}

.lead-footer {
  margin-top: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.secondary-picks {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.pick-row {
  padding: 16px 20px;
  border-radius: 18px;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.pick-cat {
  font-size: 11.5px;
  font-weight: 800;
  color: var(--prism-accent-spectrum);
}

.pick-row strong {
  font-size: 15.5px;
  color: var(--prism-ink-primary);
}

.pick-row p {
  margin: 0;
  font-size: 13px;
  color: var(--prism-ink-secondary);
}

/* === 10. 应用商店式官方客户端陈列架 === */
.shelf-shell {
  padding: 28px 30px;
}

.app-dock-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 14px;
}

.app-tile {
  background: #FFFFFF;
  border-radius: 20px;
  padding: 18px 14px;
  text-align: center;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  box-shadow: 0 4px 16px rgba(32, 43, 60, 0.04);
}

.app-icon-box {
  width: 60px;
  height: 60px;
  border-radius: 16px;
  background: var(--prism-bg-aurora);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.app-icon-box img {
  width: 52px;
  height: 52px;
  border-radius: 13px;
  object-fit: cover;
}

.app-name {
  font-size: 14.5px;
  font-weight: 800;
  color: var(--prism-ink-primary);
}

.app-kind {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 99px;
}

.app-kind.is-client {
  background: rgba(68, 104, 242, 0.1);
  color: var(--prism-accent-spectrum);
}

.app-kind.is-core {
  background: rgba(215, 200, 255, 0.44);
  color: #4D358C;
}

.app-os {
  font-size: 11.5px;
  color: var(--prism-ink-muted);
}

/* === 11. 官方 AI 工具四列双排晶体入口 === */
.ai-brand-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.ai-entry {
  padding: 18px 18px;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ai-entry-top {
  display: flex;
  align-items: center;
  gap: 11px;
}

.ai-logo-slot {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--prism-bg-aurora);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ai-logo-slot img {
  width: 30px;
  height: 30px;
  object-fit: contain;
}

.ai-entry-top h3 {
  margin: 0;
  font-size: 15.5px;
  color: var(--prism-ink-primary);
}

.ai-entry-top span {
  font-size: 11.5px;
  color: var(--prism-ink-muted);
}

.ai-net-tip {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.58;
  color: var(--prism-ink-secondary);
}

.ai-entry-actions {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  font-size: 12.5px;
  font-weight: 700;
  padding-top: 8px;
  border-top: 1px solid rgba(228, 235, 244, 0.8);
}

.ai-official-link {
  color: var(--prism-ink-muted);
}

/* === 12. 四象限知识图谱 === */
.silo-quadrants {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.silo-box {
  padding: 22px 24px;
  border-radius: 22px;
}

.silo-code {
  font-size: 11.5px;
  font-weight: 800;
  color: var(--prism-accent-spectrum);
  letter-spacing: 0.05em;
}

.silo-box h3 {
  margin: 6px 0 14px;
  font-size: 17.5px;
  color: var(--prism-ink-primary);
}

.silo-box ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: 1fr;
  gap: 9px;
}

.silo-box li a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-radius: 11px;
  background: var(--prism-bg-aurora);
  color: var(--prism-ink-secondary);
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none;
}

.silo-box li a::after {
  content: "→";
  color: var(--prism-accent-spectrum);
  font-weight: 700;
}

.silo-box li a:hover {
  background: rgba(68, 104, 242, 0.09);
  color: var(--prism-accent-spectrum);
}

/* === 13. 分类问答布局 === */
.faq-split {
  display: grid;
  grid-template-columns: 0.85fr 1.35fr;
  gap: 28px;
  padding: 30px 32px;
}

.faq-nav-col h2 {
  margin: 6px 0 10px;
  font-size: 22px;
}

.faq-nav-col p {
  margin: 0 0 18px;
  font-size: 13.8px;
  line-height: 1.65;
  color: var(--prism-ink-secondary);
}

.faq-cat-buttons {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
}

.faq-cat-buttons button {
  text-align: left;
  padding: 11px 16px;
  border-radius: 14px;
  border: none;
  background: rgba(247, 249, 252, 0.9);
  color: var(--prism-ink-secondary);
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}

.faq-cat-buttons button.is-active {
  background: var(--prism-accent-spectrum);
  color: #FFFFFF;
}

.faq-all-link {
  font-size: 13.5px;
  font-weight: 700;
}

.faq-list-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.faq-qa-card {
  background: #FFFFFF;
  border-radius: 18px;
  padding: 18px 20px;
  box-shadow: 0 4px 14px rgba(32, 43, 60, 0.04);
}

.faq-qa-card h3 {
  margin: 0 0 8px;
  font-size: 16px;
  color: var(--prism-ink-primary);
}

.faq-qa-card p {
  margin: 0 0 10px;
  font-size: 14px;
  line-height: 1.72;
  color: var(--prism-ink-secondary);
}

.faq-deep-link {
  font-size: 13px;
  font-weight: 700;
}

/* === 全视口响应式适配（320px — 1920px 零横向溢出） === */
@media (max-width: 1120px) {
  .hero-glass-shell,
  .showcase-split,
  .editorial-asymmetric,
  .faq-split {
    grid-template-columns: minmax(0, 1fr);
  }
  .intent-strip {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .intent-right {
    align-items: flex-start;
  }
  .intent-sublinks {
    justify-content: flex-start;
  }
  .app-dock-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .ai-brand-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .portal-home {
    gap: 38px;
  }
  .hero-glass-shell {
    padding: 24px 20px;
  }
  .hero-facts,
  .magazine-grid,
  .dossier-wall,
  .silo-quadrants {
    grid-template-columns: 1fr;
  }
  .app-dock-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .ai-brand-grid {
    grid-template-columns: 1fr;
  }
  .mag-cover,
  .lead-feature,
  .faq-split,
  .shelf-shell,
  .quick-rank-panel {
    padding: 22px 18px;
  }
}

@media (max-width: 374px) {
  .app-dock-grid {
    grid-template-columns: 1fr;
  }
}
</style>
