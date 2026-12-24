import assert from 'node:assert/strict';
import { getSiteRoutes, SITE_URL } from '../src/lib/site-routes.js';
import { getSortedPostsData } from '../src/lib/markdown.js';
import { SERVICE_PAGES } from '../src/lib/service-pages.js';
import { detailedRepairCases } from '../src/lib/config.js';

// 在生产构建上发真实 HTTP 请求，避免只检查源码而漏掉状态码错误。
const origin = process.argv.includes('--production') ? SITE_URL : 'http://127.0.0.1:3461';
async function get(path, status = 200) {
  const res = await fetch(origin + path, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
  assert.equal(res.status, status, `${path} 预期 ${status}，实际 ${res.status}`);
  return res.text();
}

const missing = await get('/faq/rail-rus', 404);
assert.match(missing, /<meta name="robots" content="[^"]*noindex/);
const sitemap = await get('/sitemap.xml');
const pages = new Map();
const titles = new Set();
for (const { path } of getSiteRoutes()) {
  const url = SITE_URL + path;
  assert.ok(sitemap.includes(`<loc>${url}</loc>`), path);
  const html = await get(path);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(canonical && new URL(canonical).href, url, path);
  assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/, path);
  assert.equal(html.match(/<h1\b/g)?.length, 1, path);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), path);
  titles.add(title);
  pages.set(path, html);
}

for (const post of getSortedPostsData()) {
  const html = pages.get(`/faq/${post.slug}`);
  const image = post.poster || '/images/logo.jpg';
  assert.ok(html.includes(`property="og:image" content="${SITE_URL}${image}"`), post.slug);
  assert.match(html, /<meta name="description" content="[^"]+[^…"]"/, post.slug);
  if (post.relatedService) assert.ok(html.includes(`href="${post.relatedService.href}"`), post.slug);
}
for (const [section, items] of [['services', SERVICE_PAGES], ['cases', detailedRepairCases]]) {
  for (const item of items) {
    const page = pages.get(`/${section}/${item.slug}`);
    for (const { href } of item.relatedFaqs || []) {
      assert.ok(page.includes(`href="${href}"`), `${item.slug} → ${href}`);
    }
  }
}
await get('/favicon.ico');
await get('/llms.txt');
console.log(`${origin} 的 ${pages.size} 个规范页、FAQ 分享图、相关链接、404 和静态文件检查通过。`);
