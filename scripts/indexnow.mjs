import fs from 'node:fs';
import path from 'node:path';

/**
 * IndexNow 提交脚本（严禁虚构 Key；未配置真实 INDEXNOW_KEY 时仅做规范校验不发送请求）
 * 使用方法：
 *   INDEXNOW_KEY=<你的真实Key> node scripts/indexnow.mjs [--submit]
 */
const ROOT = process.cwd();
const DIST = path.join(ROOT, 'docs/.vitepress/dist');
const SITE_HOST = 'tizitj.cc';
const SITE_URL = `https://${SITE_HOST}`;

const key = (process.env.INDEXNOW_KEY || '').trim();
const shouldSubmit = process.argv.includes('--submit');

async function main() {
  const smPath = path.join(DIST, 'sitemap.xml');
  if (!fs.existsSync(smPath)) {
    console.error('[indexnow] 未找到 sitemap.xml，请先运行 npm run build。');
    process.exit(1);
  }
  const sm = fs.readFileSync(smPath, 'utf8');
  const urlList = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()).filter((u) => u.startsWith(SITE_URL));

  if (!key) {
    console.log(`[indexnow] 检测到 ${urlList.length} 条正式 sitemap URL。`);
    console.log('[indexnow] 未提供环境变量 INDEXNOW_KEY，按安全规范不创建假 Key，也不发送提交请求。');
    console.log('[indexnow] 部署前请设置真实 8-128 位字母数字 Key 并执行：INDEXNOW_KEY=xxx npm run build && INDEXNOW_KEY=xxx npm run indexnow -- --submit');
    return;
  }

  const keyFile = path.join(DIST, `${key}.txt`);
  if (!fs.existsSync(keyFile) || fs.readFileSync(keyFile, 'utf8').trim() !== key) {
    fs.writeFileSync(keyFile, key, 'utf8');
    console.log(`[indexnow] 已创建校验文件：${keyFile}`);
  }

  if (!shouldSubmit) {
    console.log(`[indexnow] 干跑校验通过：key=${key.slice(0, 4)}***，待提交 URL=${urlList.length} 条。添加 --submit 参数以实际提交。`);
    return;
  }

  const payload = {
    host: SITE_HOST,
    key,
    keyLocation: `${SITE_URL}/${key}.txt`,
    urlList
  };
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload)
  });
  console.log(`[indexnow] 提交返回状态 HTTP ${res.status}（注意：提交成功仅代表接收，不等于立即收录）。`);
}

main();
