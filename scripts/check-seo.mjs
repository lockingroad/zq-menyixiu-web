import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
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
const descriptions = new Set();
let questionCount = 0;
const routes = getSiteRoutes();
assert.equal(sitemap.match(/<loc>/g)?.length, routes.length, '站点地图网址数量');
for (const { path, lastModified } of routes) {
  const url = SITE_URL + path;
  assert.ok(sitemap.includes(`<loc>${url}</loc>\n<lastmod>${lastModified}T00:00:00.000Z</lastmod>`), path);
  const html = await get(path);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(canonical && new URL(canonical).href, url, path);
  assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/, path);
  assert.equal(html.match(/<h1\b/g)?.length, 1, path);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), path);
  titles.add(title);
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(description && !descriptions.has(description) && !description.endsWith('…'), path);
  descriptions.add(description);
  assert.ok(html.includes(`property="og:image" content="${SITE_URL}/`), path);
  const entities = [...html.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/gs)]
    .flatMap(match => {
      const data = JSON.parse(match[1]);
      return data['@graph'] || [data];
    });
  assert.ok(entities.some(item => item['@type'] === 'LocalBusiness'), path);
  if (path.startsWith('/cases/') || path.startsWith('/faq/')) {
    const article = entities.find(item => item['@type'] === 'Article');
    assert.equal(article?.dateModified, lastModified, path);
  }
  if (path.startsWith('/services/') || path.startsWith('/faq/')) {
    const faq = entities.find(item => item['@type'] === 'FAQPage');
    assert.ok(faq?.mainEntity.length, path);
    // 只在正文核对，避免 JSON-LD 或 Next.js 内联脚本本身让检查误通过。
    const body = html.split('<body')[1].replace(/<script\b.*?<\/script>/gs, '')
      .replace(/<[^>]+>/g, '').replaceAll('&quot;', '"').replaceAll('&#x27;', "'")
      .replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
    for (const question of faq.mainEntity) {
      assert.ok(body.includes(question.name) && body.includes(question.acceptedAnswer.text), path);
      questionCount++;
    }
  }
  pages.set(path, html);
}

const posts = getSortedPostsData();
const videos = new Set(posts.map(post => post.video?.src).filter(Boolean));
let linkCount = 0;
for (const [path, html] of pages) {
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="(\/[^"#?]*)/g)) {
    if (videos.has(href)) continue;
    assert.ok(pages.has(href), `${path} → ${href}`);
    linkCount++;
  }
}

for (const post of posts) {
  const html = pages.get(`/faq/${post.slug}`);
  const image = post.poster || '/images/logo.jpg';
  assert.ok(html.includes(`property="og:image" content="${SITE_URL}${image}"`), post.slug);
  if (post.video) assert.ok(html.includes(`<source src="${post.video.src}"`), post.slug);
  if (post.sourceUrl) assert.ok(html.includes(`href="${post.sourceUrl}"`), post.slug);
  if (post.relatedService) assert.ok(html.includes(`href="${post.relatedService.href}"`), post.slug);
}
for (const [section, items] of [['services', SERVICE_PAGES], ['cases', detailedRepairCases]]) {
  for (const item of items) {
    const path = `/${section}/${item.slug}`;
    const page = pages.get(path);
    const index = pages.get(section === 'services' ? '/' : '/cases');
    assert.ok(index.split('<footer')[0].includes(`href="${path}"`), path);
    if (item.serviceSlug) {
      const servicePath = `/services/${item.serviceSlug}`;
      assert.ok(page.split('<footer')[0].includes(`href="${servicePath}"`), path);
      assert.ok(pages.get(servicePath).includes(`href="${path}"`), servicePath);
    }
    for (const note of item.notes || []) assert.ok(page.includes(note.title), path);
    for (const { href } of item.relatedFaqs || []) {
      assert.ok(page.includes(`href="${href}"`), `${item.slug} → ${href}`);
    }
  }
}
await get('/favicon.ico');
assert.equal(await get('/llms.txt'), readFileSync(new URL('../public/llms.txt', import.meta.url), 'utf8'));
console.log(`${origin} 的 ${pages.size} 个规范页、${questionCount} 组结构化问答与正文、分享图、${linkCount} 处页面内链、404 和静态文件检查通过。`);
