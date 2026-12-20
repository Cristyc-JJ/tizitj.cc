import { defineConfig, type HeadConfig } from 'vitepress';

const SITE_URL = 'https://tizitj.cc';
const SITE_NAME = '权威梯子推荐';
const SITE_SLOGAN = '专业评测，理性选择，找到适合你的梯子。';

// 可选 Algolia 配置：仅当环境变量真实存在时启用，严禁虚构 API Key；默认自动采用 Pagefind 静态全文检索
const hasValidAlgolia = Boolean(
  process.env.ALGOLIA_APP_ID &&
  process.env.ALGOLIA_API_KEY &&
  process.env.ALGOLIA_INDEX_NAME
);

function toCanonicalPath(relativePath: string): string {
  let p = '/' + relativePath.replace(/\\/g, '/');
  if (p.endsWith('/index.md')) {
    p = p.slice(0, -'index.md'.length);
  } else if (p.endsWith('.md')) {
    p = p.slice(0, -'.md'.length) + '/';
  }
  if (!p.startsWith('/')) p = '/' + p;
  return p;
}

const SECTION_NAMES: Record<string, string> = {
  ranking: '梯子推荐排行榜',
  annual: '年度专题',
  '2026': '2026 年度总结',
  '2027': '2027 梯子前瞻',
  reviews: '品牌评测档案',
  compare: '套餐与成本研究',
  guide: '梯子选购指南',
  clients: '官方客户端中心',
  ai: '官方 AI 工具中心',
  network: '网络技术百科',
  airport: '机场推荐辅助专题',
  faq: '常见问题库',
  about: '关于与编辑标准'
};

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_NAME,
  titleTemplate: `:title｜${SITE_NAME}`,
  description:
    '权威梯子推荐（tizitj.cc）汇总 12 家梯子品牌档案、套餐价格、节点线路、官方客户端与 AI 网络知识，通过公开可追溯的评价标准帮助用户理性选择适合自己的梯子。',
  cleanUrls: true,
  lastUpdated: false,
  appearance: false, // 本站采用独立 Prism Intelligence 极光白光学棱镜视觉系统

  markdown: {
    config(md) {
      const defaultTableOpen =
        md.renderer.rules.table_open ||
        ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));
      const defaultTableClose =
        md.renderer.rules.table_close ||
        ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));
      md.renderer.rules.table_open = (tokens, idx, options, env, self) =>
        `<div class="prism-table-scroll">${defaultTableOpen(tokens, idx, options, env, self)}`;
      md.renderer.rules.table_close = (tokens, idx, options, env, self) =>
        `${defaultTableClose(tokens, idx, options, env, self)}</div>`;
    }
  },

  sitemap: {
    hostname: SITE_URL,
    transformItems(items) {
      return items
        .filter((item) => !item.url.includes('404'))
        .map((item) => {
          let u = item.url;
          if (u && !u.endsWith('/') && !u.endsWith('.html') && !u.endsWith('.xml')) {
            u = `${u}/`;
          }
          return {
            ...item,
            url: u
          };
        });
    }
  },

  themeConfig: {
    siteUrl: SITE_URL,
    siteName: SITE_NAME,
    englishBrand: '', // 英文品牌字段严格留空
    slogan: SITE_SLOGAN,
    searchProvider: hasValidAlgolia ? 'algolia' : 'pagefind',
    algolia: hasValidAlgolia
      ? {
          appId: process.env.ALGOLIA_APP_ID!,
          apiKey: process.env.ALGOLIA_API_KEY!,
          indexName: process.env.ALGOLIA_INDEX_NAME!
        }
      : null
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.svg' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: `${SITE_NAME} RSS 订阅`, href: `${SITE_URL}/rss.xml` }],
    ['meta', { name: 'theme-color', content: '#F7F9FC' }],
    ['meta', { name: 'format-detection', content: 'telephone=no' }],
    ...(process.env.VITE_GSC_VERIFICATION
      ? ([['meta', { name: 'google-site-verification', content: process.env.VITE_GSC_VERIFICATION }]] as HeadConfig[])
      : []),
    ...(process.env.VITE_BING_VERIFICATION
      ? ([['meta', { name: 'msvalidate.01', content: process.env.VITE_BING_VERIFICATION }]] as HeadConfig[])
      : [])
  ],

  transformHead({ pageData }) {
    const head: HeadConfig[] = [];
    const is404 = pageData.relativePath === '404.md' || pageData.isNotFound;
    const canonicalPath = toCanonicalPath(pageData.relativePath);
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;
    const fm = pageData.frontmatter || {};
    const rawTitle = fm.seoTitle || fm.title || SITE_NAME;
    const fullTitle =
      canonicalPath === '/'
        ? `${rawTitle}`
        : rawTitle.includes(SITE_NAME)
          ? rawTitle
          : `${rawTitle}｜${SITE_NAME}`;
    const description =
      fm.description ||
      '汇总梯子品牌、套餐价格、节点线路和客户端资料，通过专业的选购标准与可追溯的信息来源，帮助用户找到适合自身需求的梯子。';

    if (is404) {
      head.push(['meta', { name: 'robots', content: 'noindex, nofollow' }]);
      return head;
    }

    head.push(['meta', { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1' }]);
    head.push(['link', { rel: 'canonical', href: canonicalUrl }]);

    // Open Graph & Social Meta
    const ogType = canonicalPath === '/' || fm.schemaType === 'hub' ? 'website' : 'article';
    head.push(['meta', { property: 'og:locale', content: 'zh_CN' }]);
    head.push(['meta', { property: 'og:site_name', content: SITE_NAME }]);
    head.push(['meta', { property: 'og:type', content: ogType }]);
    head.push(['meta', { property: 'og:title', content: fullTitle }]);
    head.push(['meta', { property: 'og:description', content: description }]);
    head.push(['meta', { property: 'og:url', content: canonicalUrl }]);
    head.push(['meta', { property: 'og:image', content: `${SITE_URL}/assets/brand/og-cover.svg` }]);
    head.push(['meta', { name: 'twitter:card', content: 'summary_large_image' }]);
    head.push(['meta', { name: 'twitter:title', content: fullTitle }]);
    head.push(['meta', { name: 'twitter:description', content: description }]);
    head.push(['meta', { name: 'twitter:image', content: `${SITE_URL}/assets/brand/og-cover.svg` }]);

    // JSON-LD Structured Data (严禁虚构 AggregateRating / 虚假评分 / 虚假专家认证)
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/assets/brand/logo-main.svg`
        },
        description: SITE_SLOGAN
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description: SITE_SLOGAN,
        inLanguage: 'zh-CN',
        publisher: { '@id': `${SITE_URL}/#organization` }
      }
    ];

    // BreadcrumbList
    const segments = canonicalPath.split('/').filter(Boolean);
    const breadcrumbElements: Record<string, unknown>[] = [
      {
        '@type': 'ListItem',
        position: 1,
        name: '首页',
        item: `${SITE_URL}/`
      }
    ];
    let accPath = '';
    segments.forEach((seg, idx) => {
      accPath += `/${seg}`;
      const isLast = idx === segments.length - 1;
      breadcrumbElements.push({
        '@type': 'ListItem',
        position: idx + 2,
        name: isLast ? (fm.breadcrumbTitle || fm.title || SECTION_NAMES[seg] || seg) : (SECTION_NAMES[seg] || seg),
        item: `${SITE_URL}${accPath}/`
      });
    });

    if (canonicalPath !== '/') {
      graph.push({
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: breadcrumbElements
      });
    }

    // WebPage
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: fullTitle,
      description,
      inLanguage: 'zh-CN',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      ...(canonicalPath !== '/' ? { breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` } } : {}),
      datePublished: fm.publishedAt || '2026-12-20',
      dateModified: fm.updatedAt || '2026-12-20'
    });

    // ItemList (for homepage, ranking, reviews hub, clients hub, ai hub)
    if (Array.isArray(fm.itemList) && fm.itemList.length > 0) {
      graph.push({
        '@type': 'ItemList',
        name: fm.itemListName || rawTitle,
        numberOfItems: fm.itemList.length,
        itemListElement: fm.itemList.map((it: { name: string; url: string }, index: number) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: it.name,
          url: it.url.startsWith('http') ? it.url : `${SITE_URL}${it.url}`
        }))
      });
    }

    // Article (for editorial research, reviews, annual reports, guides, tutorials)
    if (fm.isArticle !== false && canonicalPath !== '/' && fm.schemaType !== 'hub') {
      graph.push({
        '@type': 'Article',
        headline: fm.h1 || fm.title || rawTitle,
        description,
        mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` },
        datePublished: fm.publishedAt || '2026-12-20',
        dateModified: fm.updatedAt || '2026-12-20',
        inLanguage: 'zh-CN',
        author: {
          '@type': 'Organization',
          name: `${SITE_NAME}编辑核验组`,
          url: `${SITE_URL}/about/`
        },
        publisher: { '@id': `${SITE_URL}/#organization` }
      });
    }

    // HowTo (for step-by-step official client setup guides)
    if (Array.isArray(fm.howToSteps) && fm.howToSteps.length > 0) {
      graph.push({
        '@type': 'HowTo',
        name: fm.howToName || rawTitle,
        description,
        step: fm.howToSteps.map((s: { name: string; text: string }, idx: number) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: s.name,
          text: s.text
        }))
      });
    }

    // FAQPage (only when actual visible FAQs are rendered on the page)
    if (Array.isArray(fm.faqs) && fm.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: fm.faqs.map((f: { q: string; a: string }) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a
          }
        }))
      });
    }

    head.push([
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
    ]);

    return head;
  }
});
