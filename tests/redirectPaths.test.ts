import { test } from 'node:test';
import assert from 'node:assert/strict';
import { blogSlugOfPath, isReservedPath, normalizePath, parseSourcePath, parseTargetUrl, targetPath } from '@/lib/redirectPaths';

test('normalizePath lower-cases, drops trailing slashes and folds /blog into /blogs', () => {
  assert.equal(normalizePath('/Services/Old-Page/'), '/services/old-page');
  assert.equal(normalizePath('/blog/my-post'), '/blogs/my-post');
  assert.equal(normalizePath('/blog'), '/blogs');
  assert.equal(normalizePath('/blogger'), '/blogger');
  assert.equal(normalizePath('/'), '/');
});

test('parseSourcePath accepts any site page, not just blog posts', () => {
  assert.equal(parseSourcePath('/services/old-page'), '/services/old-page');
  assert.equal(parseSourcePath('/about-us/'), '/about-us');
  assert.equal(parseSourcePath('services/old-page'), '/services/old-page');
  assert.equal(parseSourcePath('/blogs/My-Old-Post'), '/blogs/my-old-post');
  assert.equal(parseSourcePath('/blog/my-old-post'), '/blogs/my-old-post');
  assert.equal(parseSourcePath('/contact.html'), '/contact.html');
});

test('parseSourcePath strips the host, query string and fragment from pasted links', () => {
  assert.equal(parseSourcePath('https://vareweb.com/services/old-page?utm_source=x#top'), '/services/old-page');
  assert.equal(parseSourcePath('https://www.vareweb.com/blogs/old-post/'), '/blogs/old-post');
});

test('parseSourcePath rejects unusable or dangerous sources', () => {
  assert.equal(parseSourcePath(''), null);
  assert.equal(parseSourcePath('   '), null);
  assert.equal(parseSourcePath('about'), null, 'a bare word is ambiguous');
  assert.equal(parseSourcePath('/'), null, 'the homepage cannot be redirected');
  assert.equal(parseSourcePath('https://vareweb.com'), null);
  assert.equal(parseSourcePath('//evil.example/x'), null);
  assert.equal(parseSourcePath('/two words'), null);
  assert.equal(parseSourcePath('/a//b'), null);
  assert.equal(parseSourcePath(`/${'a'.repeat(200)}`), null, 'longer than the indexed column');
});

test('parseSourcePath refuses the signed-in areas, the API and Next internals', () => {
  for (const path of ['/admin', '/admin/blogs', '/portal/login', '/client-portal', '/api/contact', '/_next/static/x']) {
    assert.equal(parseSourcePath(path), null, path);
    assert.equal(isReservedPath(path), true, path);
  }
  // Prefix lookalikes are ordinary pages.
  assert.equal(parseSourcePath('/administration'), '/administration');
  assert.equal(parseSourcePath('/portfolio/old-work'), '/portfolio/old-work');
  assert.equal(parseSourcePath('/client-preview'), '/client-preview');
});

test('parseTargetUrl accepts paths, http(s) URLs and bare slugs only', () => {
  assert.equal(parseTargetUrl('/services/new-page'), '/services/new-page');
  assert.equal(parseTargetUrl('https://example.com/x'), 'https://example.com/x');
  assert.equal(parseTargetUrl('My-New-Post'), '/blogs/my-new-post');
  assert.equal(parseTargetUrl('//evil.example'), null);
  assert.equal(parseTargetUrl('javascript:alert(1)'), null);
  assert.equal(parseTargetUrl('/has space'), null);
  assert.equal(parseTargetUrl(''), null);
});

test('targetPath resolves on-site destinations and ignores external ones', () => {
  assert.equal(targetPath('/Services/New/'), '/services/new');
  assert.equal(targetPath('/services/new?x=1#y'), '/services/new');
  assert.equal(targetPath('https://vareweb.com/blogs/a'), '/blogs/a');
  assert.equal(targetPath('https://www.vareweb.com/blog/a'), '/blogs/a');
  assert.equal(targetPath('https://example.com/blogs/a'), null);
  assert.equal(targetPath('https://vareweb.com.evil.example/blogs/a'), null);
});

test('blogSlugOfPath only matches single-segment blog post URLs', () => {
  assert.equal(blogSlugOfPath('/blogs/my-post'), 'my-post');
  assert.equal(blogSlugOfPath('/blogs'), null);
  assert.equal(blogSlugOfPath('/blogs/a/b'), null);
  assert.equal(blogSlugOfPath('/services/my-post'), null);
});
