import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { detailedRepairCases, PHONE } from '../src/lib/config.js';
import { getPostData, getSortedPostsData } from '../src/lib/markdown.js';
import { SERVICE_PAGES } from '../src/lib/service-pages.js';
import { getCanonicalUrls } from '../src/lib/site-routes.js';

test('拼错的 FAQ 地址不读文件，合法地址仍能获取正文', async () => {
  assert.equal(await getPostData('rail-rus'), null);
  assert.equal(await getPostData('../faq/rail-rust'), null);
  assert.ok((await getPostData('rail-rust')).contentHtml);
});

test('六篇文字 FAQ 的摘要完整，并与相关服务互相链接', async () => {
  for (const slug of ['door-stuck', 'spring-broken', 'rail-rust', 'auto-rebound', 'motor-humming', 'remote-failure']) {
    const post = await getPostData(slug);
    assert.match(post.excerpt, /[。！？]$/, slug);
    assert.ok(post.faqs.length >= 2, slug);
    assert.ok(post.contentHtml.match(/<h2>/g)?.length >= 3, slug);
    assert.doesNotMatch(post.contentHtml, /专用加力杆 and|安全无误|钣金锤进行敲打/);
    const service = SERVICE_PAGES.find(item => post.relatedService?.href === `/services/${item.slug}`);
    assert.ok(service?.relatedFaqs.some(link => link.href === `/faq/${slug}`), slug);
  }
});

test('服务和案例中的故障链接指向已发布的 FAQ，卷帘门实拍有对应入口', () => {
  const faqs = new Set(getSortedPostsData().map(post => `/faq/${post.slug}`));
  for (const item of [...SERVICE_PAGES, ...detailedRepairCases]) {
    const links = item.relatedFaqs || [];
    assert.equal(new Set(links.map(link => link.href)).size, links.length);
    for (const link of links) {
      assert.ok(link.label && faqs.has(link.href), `${item.slug} → ${link.href}`);
    }
  }
  for (const slug of ['xintiandi-underground-garage-tubular-motor', 'hualian-south-industrial-roller-door']) {
    assert.ok(detailedRepairCases.find(item => item.slug === slug)?.relatedFaqs?.length, slug);
  }
});

test('文字案例保留维修日期和解读，关联的案例和服务均有详情页', () => {
  const slugs = new Set(detailedRepairCases.map(item => item.slug));
  assert.equal(slugs.size, detailedRepairCases.length);
  const textCases = detailedRepairCases.filter(item => item.notes);
  assert.ok(textCases.length >= 6);
  for (const item of textCases) {
    assert.ok(item.published >= item.date && item.desc && item.safetyText, item.slug);
    assert.ok(item.notes.length >= 2 && item.notes.every(note => note.title && note.text), item.slug);
    assert.ok(!item.images && !item.featured, item.slug);
  }
  for (const item of detailedRepairCases) {
    assert.ok(item.images?.length || item.notes?.length, item.slug);
    if (item.serviceSlug) assert.ok(SERVICE_PAGES.some(page => page.slug === item.serviceSlug), item.slug);
    if (item.relatedCase) assert.ok(item.relatedCase !== item.slug && slugs.has(item.relatedCase), item.slug);
  }
});

test('品牌图标有效，llms.txt 的电话和规范链接与网站一致', () => {
  const icon = readFileSync(new URL('../public/favicon.ico', import.meta.url));
  assert.equal(icon.subarray(0, 4).toString('hex'), '00000100');
  assert.ok(icon.readUInt16LE(4) > 0);
  const text = readFileSync(new URL('../public/llms.txt', import.meta.url), 'utf8');
  assert.ok(text.includes(PHONE));
  const urls = [...text.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map(match => match[1]);
  const canonical = new Set(getCanonicalUrls());
  assert.ok(urls.length >= 6);
  for (const url of urls) assert.ok(canonical.has(url), url);
  for (const { slug } of SERVICE_PAGES) assert.ok(urls.some(url => url.endsWith(`/services/${slug}`)), slug);
});
