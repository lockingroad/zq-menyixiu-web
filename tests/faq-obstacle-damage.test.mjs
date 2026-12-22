import test from 'node:test';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { getPostData } from '../src/lib/markdown.js';
import { getServicePageBySlug } from '../src/lib/service-pages.js';
import { getSiteRoutes } from '../src/lib/site-routes.js';

const slug = 'roller-door-obstacle-damage';
const previous = 'roller-door-obstacle-motor-spinning';

test('遇阻动画与空转实拍各自保留视频和抖音出处，并可相互查阅', async () => {
  const post = await getPostData(slug);
  const original = await getPostData(previous);
  assert.equal(post.sourceUrl, 'https://v.douyin.com/FkeVcljfEXE/');
  assert.equal(original.sourceUrl, 'https://v.douyin.com/ObGi3yIOf-E/');
  assert.equal(post.video.src, `/videos/faq/${slug}.mp4`);
  assert.equal(original.video.src, `/videos/faq/${previous}.mp4`);
  assert.ok(post.contentHtml.includes(`href="/faq/${previous}"`));
  assert.ok(original.contentHtml.includes(`href="/faq/${slug}"`));
  assert.equal(post.video.label, '原理讲解');
  assert.equal(post.images.length, 4);
  for (const url of [post.video.src, post.poster, ...post.images.map(image => image.src)]) {
    assert.ok(statSync(new URL(`../public${url}`, import.meta.url)).size > 0, url);
  }
});

test('遇阻后先停门，留缝还要排查门体，电机服务页提供对应入口', async () => {
  const post = await getPostData(slug);
  assert.match(post.directAnswer, /先停门/);
  const gap = post.faqs.find(faq => faq.question.includes('留缝'));
  assert.match(gap.answer, /不一定/);
  assert.match(gap.answer, /底梁/);
  const service = getServicePageBySlug('motor-limit-repair');
  assert.equal(post.relatedService.href, `/services/${service.slug}`);
  assert.ok(service.relatedFaqs.some(faq => faq.href === `/faq/${slug}`));
  const route = getSiteRoutes().find(entry => entry.path === `/faq/${slug}`);
  assert.equal(route.lastModified, post.updated);
});
