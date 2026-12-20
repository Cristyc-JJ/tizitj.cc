import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'docs/.vitepress/dist');
const SITE_URL = 'https://tizitj.cc';
const SITE_NAME = '权威梯子推荐';
const SITE_DESC = '汇总梯子品牌、套餐价格、节点线路和客户端资料，通过专业的选购标准与可追溯的信息来源，帮助用户找到适合自身需求的梯子。';

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function collectHtmlPages(dir, base = dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (ent.name === 'assets' || ent.name === 'pagefind') continue;
      collectHtmlPages(full, base, out);
    } else if (ent.isFile() && ent.name.endsWith('.html')) {
      const rel = path.relative(base, full).replace(/\\/g, '/');
      if (rel === '404.html') continue;
      let urlPath = '/' + rel;
      if (urlPath.endsWith('/index.html')) urlPath = urlPath.slice(0, -'index.html'.length);
      else urlPath = urlPath.slice(0, -'.html'.length) + '/';
      out.push({ full, rel, urlPath });
    }
  }
  return out;
}

function generateRobots() {
  const robots = `User-agent: *
Allow: /
Disallow: /404.html
Disallow: /404

Sitemap: ${SITE_URL}/sitemap.xml
`;
  fs.writeFileSync(path.join(DIST, 'robots.txt'), robots, 'utf8');
  console.log('[postbuild] Generated robots.txt');
}

function generateRss(pages) {
  const items = [];
  for (const p of pages) {
    if (p.urlPath === '/') continue;
    const html = fs.readFileSync(p.full, 'utf8');
    const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || p.urlPath)
      .replace(/｜权威梯子推荐$/, '')
      .trim();
    const desc = (html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i)?.[1] || SITE_DESC).trim();
    const pubMatch = html.match(/"datePublished"\s*:\s*"(\d{4}-\d{2}-\d{2})"/);
    const pubDate = pubMatch ? new Date(`${pubMatch[1]}T08:00:00+08:00`).toUTCString() : new Date('2026-12-20T08:00:00+08:00').toUTCString();
    items.push({
      title,
      link: `${SITE_URL}${p.urlPath}`,
      desc,
      pubDate
    });
  }
  const rssItems = items
    .slice(0, 50)
    .map(
      (i) => `    <item>
      <title>${escapeXml(i.title)}</title>
      <link>${escapeXml(i.link)}</link>
      <guid isPermaLink="true">${escapeXml(i.link)}</guid>
      <description>${escapeXml(i.desc)}</description>
      <pubDate>${i.pubDate}</pubDate>
    </item>`
    )
    .join('\n');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <link>${SITE_URL}/</link>
    <description>${escapeXml(SITE_DESC)}</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
${rssItems}
  </channel>
</rss>
`;
  fs.writeFileSync(path.join(DIST, 'rss.xml'), rss, 'utf8');
  console.log(`[postbuild] Generated rss.xml (${Math.min(50, items.length)} items)`);
}

function generateDeployConfigs() {
  // Apache .htaccess
  const htaccess = `# tizitj.cc｜权威梯子推荐 - Apache 静态部署配置
Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html

# 强制 HTTPS 与去除多余双重斜杠
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTPS} !=on
  RewriteCond %{HTTP_HOST} ^(www\\.)?tizitj\\.cc$ [NC]
  RewriteRule ^ https://tizitj.cc%{REQUEST_URI} [R=301,L]

  # 规范尾斜线（排除文件与目录已存在情况）
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_URI} !\\.(html|xml|txt|css|js|svg|png|jpg|jpeg|webp|ico|woff2|json)$ [NC]
  RewriteCond %{REQUEST_URI} !/$
  RewriteRule ^(.*)$ /$1/ [R=301,L]
</IfModule>

# 安全响应头
<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "geolocation=(), microphone=(), camera=()"
</IfModule>

# Gzip / Deflate 压缩
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css application/javascript application/json image/svg+xml application/rss+xml
</IfModule>

# 缓存策略
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 10 minutes"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType image/x-icon "access plus 1 year"
  ExpiresByType application/xml "access plus 1 hour"
</IfModule>
`;
  fs.writeFileSync(path.join(DIST, '.htaccess'), htaccess, 'utf8');

  // Cloudflare Pages _headers
  const cfHeaders = `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=(), camera=()

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/pagefind/*
  Cache-Control: public, max-age=86400

/*.html
  Cache-Control: public, max-age=600, must-revalidate
`;
  fs.writeFileSync(path.join(DIST, '_headers'), cfHeaders, 'utf8');

  // Ensure IndexNow real key file only if env var is provided
  const indexNowKey = (process.env.INDEXNOW_KEY || '').trim();
  if (indexNowKey && /^[a-zA-Z0-9-]{8,128}$/.test(indexNowKey)) {
    fs.writeFileSync(path.join(DIST, `${indexNowKey}.txt`), indexNowKey, 'utf8');
    console.log(`[postbuild] Generated IndexNow key file: ${indexNowKey}.txt`);
  } else {
    console.log('[postbuild] INDEXNOW_KEY not set; skipped key file generation (no fake key created).');
  }
  console.log('[postbuild] Generated .htaccess and Cloudflare Pages _headers');
}

function buildPagefind() {
  try {
    execSync(`npx pagefind --site "${DIST}" --exclude-selectors "header,footer,.prism-drawer-backdrop,.prism-search-overlay"`, {
      stdio: 'inherit'
    });
    console.log('[postbuild] Pagefind index generated successfully.');
  } catch (e) {
    console.error('[postbuild] Pagefind indexing warning:', e.message);
  }
}

function main() {
  if (!fs.existsSync(DIST)) {
    console.error('[postbuild] dist directory not found:', DIST);
    process.exit(1);
  }
  const pages = collectHtmlPages(DIST);
  console.log(`[postbuild] Found ${pages.length} indexable HTML pages in dist.`);
  generateRobots();
  generateRss(pages);
  generateDeployConfigs();
  buildPagefind();
}

main();
