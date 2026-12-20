import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DOCS = path.join(ROOT, 'docs');
const DIST = path.join(DOCS, '.vitepress/dist');
const SITE_URL = 'https://tizitj.cc';

function stripFrontmatter(raw) {
  return raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
}

function walkFiles(dir, extRe, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (ent.name === 'node_modules' || ent.name === 'cache' || ent.name === 'dist' || ent.name === '.git') continue;
      walkFiles(full, extRe, out);
    } else if (ent.isFile() && extRe.test(ent.name)) {
      out.push(full);
    }
  }
  return out;
}

function runSourceCheck() {
  const mdFiles = walkFiles(DOCS, /\.md$/i).filter((f) => !f.includes('.vitepress'));
  const titles = new Map();
  const descs = new Map();
  const urls = new Map();
  const issues = [];
  const rows = [];

  for (const file of mdFiles) {
    const raw = fs.readFileSync(file, 'utf8');
    const rel = path.relative(DOCS, file).replace(/\\/g, '/');
    if (rel === '404.md') continue;

    let urlPath = '/' + rel;
    if (urlPath.endsWith('/index.md')) urlPath = urlPath.slice(0, -'index.md'.length);
    else urlPath = urlPath.slice(0, -'.md'.length) + '/';

    const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || '';
    const title = (fm.match(/^seoTitle:\s*(.+)$/m)?.[1] || fm.match(/^title:\s*(.+)$/m)?.[1] || '').trim().replace(/^["']|["']$/g, '');
    const h1 = (fm.match(/^h1:\s*(.+)$/m)?.[1] || title).trim().replace(/^["']|["']$/g, '');
    const desc = (fm.match(/^description:\s*(.+)$/m)?.[1] || '').trim().replace(/^["']|["']$/g, '');
    const updatedAt = (fm.match(/^updatedAt:\s*["']?([^"'\r\n]+)/m)?.[1] || '').trim();
    const layout = (fm.match(/^layout:\s*["']?([^"'\r\n]+)/m)?.[1] || '').trim();

    if (!title) issues.push({ level: 'error', type: 'missing-title', page: urlPath });
    if (!desc) issues.push({ level: 'warn', type: 'missing-description', page: urlPath });

    if (title) {
      if (titles.has(title)) issues.push({ level: 'error', type: 'duplicate-title', page: urlPath, dupOf: titles.get(title) });
      else titles.set(title, urlPath);
    }
    if (desc) {
      if (descs.has(desc)) issues.push({ level: 'warn', type: 'duplicate-desc', page: urlPath, dupOf: descs.get(desc) });
      else descs.set(desc, urlPath);
    }
    if (urls.has(urlPath)) issues.push({ level: 'error', type: 'duplicate-url', page: urlPath });
    else urls.set(urlPath, rel);

    const body = stripFrontmatter(raw)
      .replace(/```[\s\S]*?```/g, '')
      .replace(/https?:\/\/\S+/g, '')
      .replace(/<[^>]+>/g, '')
      .replace(/[#*_>`|\-\[\]()]/g, ' ');
    const cjkChars = (body.match(/[\u4e00-\u9fa5]/g) || []).length;
    rows.push({ urlPath, rel, layout, title, h1, desc, cjkChars, updatedAt });
  }

  // Check broken internal links in built dist if exists, else source
  let brokenLinks = [];
  let sitemapCount = 0;
  let jsonLdErrors = [];
  let multiH1Pages = [];
  let missingCanonical = [];

  if (fs.existsSync(DIST)) {
    const htmlFiles = walkFiles(DIST, /\.html$/i).filter((f) => !f.includes('pagefind'));
    const validRoutes = new Set(['/']);
    for (const hf of htmlFiles) {
      const rel = path.relative(DIST, hf).replace(/\\/g, '/');
      if (rel === '404.html') continue;
      let u = '/' + rel;
      if (u.endsWith('/index.html')) u = u.slice(0, -'index.html'.length);
      else u = u.slice(0, -'.html'.length) + '/';
      validRoutes.add(u);
    }

    for (const hf of htmlFiles) {
      const rel = path.relative(DIST, hf).replace(/\\/g, '/');
      if (rel === '404.html') continue;
      const html = fs.readFileSync(hf, 'utf8');
      let u = '/' + rel;
      if (u.endsWith('/index.html')) u = u.slice(0, -'index.html'.length);
      else u = u.slice(0, -'.html'.length) + '/';

      const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
      if (h1Count !== 1) multiH1Pages.push({ page: u, h1Count });

      const canon = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1] || '';
      if (!canon || !canon.startsWith(SITE_URL)) missingCanonical.push({ page: u, canon });

      const ldMatches = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
      for (const m of ldMatches) {
        try {
          JSON.parse(m[1]);
        } catch (e) {
          jsonLdErrors.push({ page: u, err: e.message });
        }
      }

      const hrefs = [...html.matchAll(/href=["'](\/[^"'#?]+)(?:[#?][^"']*)?["']/gi)].map((m) => m[1]);
      for (const h of hrefs) {
        if (h.startsWith('/assets/') || h.startsWith('/pagefind/') || /\.(css|js|xml|svg|ico|png|webp|jpg|woff2|txt|json)$/i.test(h)) continue;
        const norm = h.endsWith('/') ? h : `${h}/`;
        if (!validRoutes.has(norm)) {
          brokenLinks.push({ from: u, to: h });
        }
      }
    }

    const smPath = path.join(DIST, 'sitemap.xml');
    if (fs.existsSync(smPath)) {
      const sm = fs.readFileSync(smPath, 'utf8');
      sitemapCount = (sm.match(/<loc>/g) || []).length;
    }
  }

  const summary = {
    checkedAt: new Date().toISOString(),
    sourcePages: rows.length,
    totalCjkChars: rows.reduce((s, r) => s + r.cjkChars, 0),
    distExists: fs.existsSync(DIST),
    sitemapCount,
    duplicateTitleCount: issues.filter((i) => i.type === 'duplicate-title').length,
    missingTitleCount: issues.filter((i) => i.type === 'missing-title').length,
    missingDescCount: issues.filter((i) => i.type === 'missing-description').length,
    brokenLinksCount: brokenLinks.length,
    jsonLdErrorsCount: jsonLdErrors.length,
    multiH1Count: multiH1Pages.length,
    missingCanonicalCount: missingCanonical.length,
    issues,
    brokenLinks: brokenLinks.slice(0, 30),
    multiH1Pages: multiH1Pages.slice(0, 20),
    missingCanonical: missingCanonical.slice(0, 20),
    jsonLdErrors: jsonLdErrors.slice(0, 10)
  };

  console.log(JSON.stringify(summary, null, 2));
  if (summary.duplicateTitleCount > 0 || summary.missingTitleCount > 0 || summary.brokenLinksCount > 0 || summary.jsonLdErrorsCount > 0) {
    process.exitCode = 1;
  }
}

runSourceCheck();
