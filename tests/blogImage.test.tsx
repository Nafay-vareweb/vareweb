import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { BlogFeaturedFigure, BlogImageFrame, featuredAlt } from '@/components/blog/BlogImage';

// Local path: outside a Next build next/image doesn't load next.config's remotePatterns.
const SRC = '/images/sample-featured.webp';

test('ALT text goes on the img alt attribute AND shows as a caption hidden from screen readers', () => {
  const html = renderToStaticMarkup(
    <BlogFeaturedFigure src={SRC} alt="Laptop showing a Shopify dashboard" caption="Laptop showing a Shopify dashboard" width={736} height={413} sizes="100vw" />
  );
  assert.match(html, /<figure/);
  assert.match(html, /alt="Laptop showing a Shopify dashboard"/);
  assert.match(html, /<figcaption aria-hidden="true"[^>]*>Laptop showing a Shopify dashboard<\/figcaption>/);
  // Known size → rendered at its real aspect ratio, never cropped.
  assert.match(html, /width="736"/);
  assert.match(html, /height="413"/);
  assert.doesNotMatch(html, /object-cover/);
});

test('missing ALT text: no empty caption, title used as the alt fallback', () => {
  const post = { title: 'Moving from Etsy to Shopify', featuredImageAlt: '', featuredImageDecorative: false };
  assert.equal(featuredAlt(post), 'Moving from Etsy to Shopify');
  const html = renderToStaticMarkup(<BlogFeaturedFigure src={SRC} alt={featuredAlt(post)} caption={null} sizes="100vw" />);
  assert.doesNotMatch(html, /figcaption/);
  assert.match(html, /aspect-video/, 'unknown size falls back to a 16:9 frame');
  assert.match(html, /object-contain/, 'and still shows the whole image');
});

test('decorative images get alt="" and no caption', () => {
  assert.equal(featuredAlt({ title: 'Anything', featuredImageAlt: 'ignored', featuredImageDecorative: true }), '');
});

test('caption text is escaped', () => {
  const html = renderToStaticMarkup(<BlogFeaturedFigure src={SRC} alt={'<img onerror=x>'} caption={'<script>alert(1)</script>'} width={10} height={10} sizes="100vw" />);
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /&lt;script&gt;/);
});

test('card frame: whole image (contain) over a decorative blurred copy hidden from assistive tech', () => {
  const html = renderToStaticMarkup(<BlogImageFrame src={SRC} alt="Card image" sizes="33vw" className="aspect-video" />);
  const imgs = html.match(/<img[^>]*>/g) ?? [];
  assert.equal(imgs.length, 2);
  assert.match(imgs[0], /aria-hidden="true"/);
  assert.match(imgs[0], /alt=""/);
  assert.match(imgs[1], /alt="Card image"/);
  assert.match(imgs[1], /object-contain/);
});
