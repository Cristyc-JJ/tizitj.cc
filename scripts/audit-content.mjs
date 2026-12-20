import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DOCS = path.join(ROOT, 'docs');
const REPORTS = path.join(ROOT, 'reports');
fs.mkdirSync(REPORTS, { recursive: true });

function walkMd(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (ent.name === '.vitepress' || ent.name === 'public') continue;
      walkMd(full, out);
    } else if (ent.isFile() && ent.name.endsWith('.md')) {
      out.push(full);
    }
  }
  return out;
}

function getNgrams(text, n = 4) {
  const clean = text.replace(/[^\u4e00-\u9fa5]/g, '');
  const set = new Set();
  for (let i = 0; i <= clean.length - n; i++) {
    set.add(clean.slice(i, i + n));
  }
  return set;
}

function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}

function parseDoc(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const rel = path.relative(DOCS, file).replace(/\\/g, '/');
  let url = '/' + rel;
  if (url.endsWith('/index.md')) url = url.slice(0, -'index.md'.length);
  else url = url.slice(0, -'.md'.length) + '/';
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || '';
  const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
  const title = (fm.match(/^title:\s*(.+)$/m)?.[1] || '').trim().replace(/^["']|["']$/g, '');
  const h1 = (fm.match(/^h1:\s*(.+)$/m)?.[1] || title).trim().replace(/^["']|["']$/g, '');
  const desc = (fm.match(/^description:\s*(.+)$/m)?.[1] || '').trim().replace(/^["']|["']$/g, '');
  const layout = (fm.match(/^layout:\s*(.+)$/m)?.[1] || '').trim().replace(/^["']|["']$/g, '');

  const cleanProse = body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/[#*_>`|\-\[\]()]/g, ' ');
  const cjk = (cleanProse.match(/[\u4e00-\u9fa5]/g) || []).length;

  const links = [...raw.matchAll(/(?:href:\s*["']|href=["']|\]\()(\/[a-zA-Z0-9\-\/]+?)(?:#[^"')\s]*)?["')\s]/g)]
    .map((m) => (m[1].endsWith('/') ? m[1] : `${m[1]}/`))
    .filter((l) => !l.startsWith('/assets/') && !/\.(xml|svg|ico|png|webp|jpg)$/i.test(l));

  return { url, rel, layout, title, h1, desc, cjk, links: [...new Set(links)], ngrams: getNgrams(cleanProse, 5) };
}

function main() {
  const files = walkMd(DOCS).filter((f) => !f.endsWith('404.md'));
  const docs = files.map(parseDoc).sort((a, b) => a.url.localeCompare(b.url));

  // Inbound link graph
  const inbound = new Map(docs.map((d) => [d.url, new Set()]));
  // Include nav links from theme files
  const themeNavFiles = [
    path.join(DOCS, '.vitepress/theme/data/navigation.ts'),
    path.join(DOCS, '.vitepress/theme/components/PortalHome.vue')
  ];
  for (const tf of themeNavFiles) {
    if (!fs.existsSync(tf)) continue;
    const text = fs.readFileSync(tf, 'utf8');
    for (const m of text.matchAll(/(?:href=|href:\s*["']|url:\s*["'])(\/[a-zA-Z0-9\-\/]+?)(?:#[^"'\s]*)?["'\s]/g)) {
      const target = m[1].endsWith('/') ? m[1] : `${m[1]}/`;
      if (inbound.has(target)) inbound.get(target).add(path.basename(tf));
    }
  }
  for (const d of docs) {
    for (const l of d.links) {
      if (l !== d.url && inbound.has(l)) inbound.get(l).add(d.url);
    }
  }

  const orphans = docs.filter((d) => d.url !== '/' && (inbound.get(d.url)?.size || 0) === 0);

  // Intra-site duplicate similarity check (Jaccard on Chinese 5-grams)
  const simPairs = [];
  for (let i = 0; i < docs.length; i++) {
    if (docs[i].cjk < 200) continue;
    for (let j = i + 1; j < docs.length; j++) {
      if (docs[j].cjk < 200) continue;
      const score = jaccard(docs[i].ngrams, docs[j].ngrams);
      if (score >= 0.14) {
        simPairs.push({ a: docs[i].url, b: docs[j].url, score: Number(score.toFixed(3)) });
      }
    }
  }
  simPairs.sort((x, y) => y.score - x.score);

  const totalCjk = docs.reduce((s, d) => s + d.cjk, 0);
  const totalOutLinks = docs.reduce((s, d) => s + d.links.length, 0);

  console.log(
    JSON.stringify(
      {
        pages: docs.length,
        totalCjkChars: totalCjk,
        avgCjkPerPage: Math.round(totalCjk / Math.max(1, docs.length)),
        totalInternalLinksInMd: totalOutLinks,
        orphanPagesCount: orphans.length,
        orphans: orphans.map((o) => o.url),
        topSimilarIntraSitePairs: simPairs.slice(0, 12),
        thinPages: docs.filter((d) => d.url !== '/' && d.cjk > 0 && d.cjk < 900).map((d) => ({ url: d.url, cjk: d.cjk }))
      },
      null,
      2
    )
  );
}

main();
