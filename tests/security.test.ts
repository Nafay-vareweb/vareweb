import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeBlockHtml, sanitizeInlineHtml, cleanUrl } from '@/lib/blocks/sanitize';
import { blocksToHtml } from '@/lib/blocks/renderHtml';
import { safeRedirectPath } from '@/lib/safeRedirect';
import { jsonLdScript } from '@/lib/jsonLd';
import type { Block } from '@/lib/blocks/types';
import { Parser } from 'htmlparser2';

// Parses the sanitizer's output the way a browser would and reports
// anything that could run script: dangerous elements, event-handler
// attributes, srcdoc, or script-capable URLs.
const FORBIDDEN_TAGS = new Set(['script', 'style', 'svg', 'math', 'object', 'embed', 'form', 'base', 'meta', 'link', 'template', 'noscript', 'textarea', 'button', 'input']);
const URL_ATTRS = new Set(['href', 'src', 'action', 'data', 'poster', 'cite']);
const BAD_URL = /^\s*(javascript|vbscript|data:(?!image\/(png|jpe?g|gif|webp|avif);))/i;
const ALLOWED_FRAME = /^https:\/\/(www\.youtube\.com|player\.vimeo\.com)\//;

function executableParts(html: string): string[] {
  const found: string[] = [];
  const parser = new Parser(
    {
      onopentag(name, attribs) {
        if (FORBIDDEN_TAGS.has(name)) found.push(`<${name}>`);
        for (const [attr, value] of Object.entries(attribs)) {
          if (attr.startsWith('on') || attr === 'srcdoc' || attr === 'formaction') found.push(`${name}[${attr}]`);
          if (URL_ATTRS.has(attr) && BAD_URL.test(value)) found.push(`${name}[${attr}=${value}]`);
        }
        if (name === 'iframe' && !ALLOWED_FRAME.test(attribs.src ?? '')) found.push('iframe without an allowlisted src');
      },
    },
    { decodeEntities: true }
  );
  parser.write(html);
  parser.end();
  return found;
}

const PAYLOADS = [
  '<script>alert(1)</script>',
  '<img src=x onerror=alert(1)>',
  '<img/src=x/onerror=alert(1)>',
  '<img src=x onerror=alert(1)//',
  '<svg/onload=alert(1)>',
  '<svg><script>alert(1)</script></svg>',
  '<math><mtext><table><mglyph><style><img src=x onerror=alert(1)>',
  '<a href="javascript:alert(1)">x</a>',
  '<a href="jav&#x61;script:alert(1)">x</a>',
  '<a href="&#106;&#97;&#118;&#97;&#115;&#99;&#114;&#105;&#112;&#116;&#58;alert(1)">x</a>',
  '<a href=" java\tscript:alert(1)">x</a>',
  '<a href="javascript&colon;alert(1)">x</a>',
  '<iframe srcdoc="&lt;script&gt;alert(1)&lt;/script&gt;"></iframe>',
  '<iframe src="javascript:alert(1)"></iframe>',
  '<iframe src="https://evil.example/"></iframe>',
  '<object data="javascript:alert(1)"></object>',
  '<embed src="javascript:alert(1)">',
  '<form action="javascript:alert(1)"><button>go</button></form>',
  '<base href="javascript:alert(1)//">',
  '<meta http-equiv="refresh" content="0;url=javascript:alert(1)">',
  '<style>@import "https://evil.example/x.css";</style>',
  '<div style="background:url(javascript:alert(1))">x</div>',
  '<div style="width: expression(alert(1))">x</div>',
  '<scr<script>ipt>alert(1)</scr</script>ipt>',
  '<p title="&quot; onmouseover=&quot;alert(1)">x</p>',
  '<details open ontoggle=alert(1)>',
  '<noscript><p title="</noscript><img src=x onerror=alert(1)>">',
  '<template><img src=x onerror=alert(1)></template>',
  '<textarea><img src=x onerror=alert(1)></textarea>',
  '<!--<img src=x onerror=alert(1)>-->',
  '<a href="data:text/html,<script>alert(1)</script>">x</a>',
  '<img src="data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=">',
];

for (const payload of PAYLOADS) {
  test(`block sanitizer neutralizes: ${payload.slice(0, 60)}`, () => {
    const out = sanitizeBlockHtml(payload);
    assert.deepEqual(executableParts(out), [], out);
  });
  test(`inline sanitizer neutralizes: ${payload.slice(0, 60)}`, () => {
    const out = sanitizeInlineHtml(payload);
    assert.deepEqual(executableParts(out), [], out);
  });
}

test('block sanitizer keeps ordinary article markup', () => {
  const html =
    '<h2 id="intro">Intro</h2><p style="text-align: center">Hello <strong>world</strong> &amp; friends</p>' +
    '<ul><li>One</li><li>Two</li></ul><table><tr><td colspan="2">Cell</td></tr></table>' +
    '<img src="https://res.cloudinary.com/x/a.webp" alt="A &quot;quoted&quot; alt" width="600" height="400">' +
    '<a href="https://vareweb.com/contact" target="_blank">Contact</a>';
  const out = sanitizeBlockHtml(html);
  assert.match(out, /<h2 id="intro">Intro<\/h2>/);
  assert.match(out, /<p style="text-align: center">Hello <strong>world<\/strong> &amp; friends<\/p>/);
  assert.match(out, /<ul><li>One<\/li><li>Two<\/li><\/ul>/);
  assert.match(out, /<td colspan="2">Cell<\/td>/);
  assert.match(out, /alt="A &quot;quoted&quot; alt"/);
  assert.match(out, /<a href="https:\/\/vareweb.com\/contact" target="_blank" rel="noopener noreferrer">Contact<\/a>/);
});

test('allowlisted video embeds survive, sandboxed', () => {
  const out = sanitizeBlockHtml('<iframe src="https://www.youtube.com/embed/abc123" width="560" height="315" allowfullscreen onload="x()"></iframe>');
  assert.match(out, /^<iframe src="https:\/\/www.youtube.com\/embed\/abc123" width="560" height="315" allowfullscreen sandbox="[^"]*" loading="lazy"><\/iframe>$/);
  assert.doesNotMatch(out, /onload/);
});

test('ids that would clobber analytics globals are dropped', () => {
  assert.doesNotMatch(sanitizeBlockHtml('<div id="dataLayer">x</div>'), /id=/);
  assert.match(sanitizeBlockHtml('<div id="pricing-table">x</div>'), /id="pricing-table"/);
});

test('inline sanitizer keeps bold/italic/links and forces safe link attributes', () => {
  const out = sanitizeInlineHtml('<b>Bold</b> <span style="color:red">plain</span> <a href="https://x.com" onclick="y()">link</a><br>');
  assert.equal(out, '<b>Bold</b> plain <a href="https://x.com" target="_blank" rel="noopener noreferrer">link</a><br>');
});

test('cleanUrl allows web, mail and phone links only', () => {
  assert.equal(cleanUrl('https://vareweb.com/a?b=1'), 'https://vareweb.com/a?b=1');
  assert.equal(cleanUrl('/blogs/x'), '/blogs/x');
  assert.equal(cleanUrl('mailto:contact@vareweb.com'), 'mailto:contact@vareweb.com');
  assert.equal(cleanUrl('tel:+14694666031'), 'tel:+14694666031');
  assert.equal(cleanUrl('javascript:alert(1)'), null);
  assert.equal(cleanUrl('JaVaScRiPt:alert(1)'), null);
  assert.equal(cleanUrl('\u0001javascript:alert(1)'), null);
  assert.equal(cleanUrl('data:text/html;base64,AAAA'), null);
});

test('image blocks escape alt/caption and refuse script URLs', () => {
  const blocks = [
    { id: '1', type: 'image', src: 'https://x.com/a.png" onerror="alert(1)', alt: '" onmouseover="alert(1)', caption: '<script>' },
    { id: '2', type: 'image', src: 'javascript:alert(1)', alt: 'x' },
  ] as unknown as Block[];
  const html = blocksToHtml(blocks);
  assert.doesNotMatch(html, /"\s*onerror=|"\s*onmouseover=|<script|javascript:/i);
  assert.match(html, /src="https:\/\/x.com\/a.png&quot; onerror=&quot;alert\(1\)"/);
  assert.equal((html.match(/<img/g) ?? []).length, 1);
});

test('login redirect only allows paths inside the area being signed into', () => {
  assert.equal(safeRedirectPath('/portal/leads?lead=1', '/portal'), '/portal/leads?lead=1');
  assert.equal(safeRedirectPath('/portal', '/portal'), '/portal');
  assert.equal(safeRedirectPath('https://evil.example', '/portal'), '/portal');
  assert.equal(safeRedirectPath('//evil.example', '/portal'), '/portal');
  assert.equal(safeRedirectPath('/\\evil.example', '/portal'), '/portal');
  assert.equal(safeRedirectPath('/%2F%2Fevil.example', '/portal'), '/portal');
  assert.equal(safeRedirectPath('javascript:alert(1)', '/portal'), '/portal');
  assert.equal(safeRedirectPath('/admin', '/portal'), '/portal');
  assert.equal(safeRedirectPath('/portal/login', '/portal'), '/portal');
  assert.equal(safeRedirectPath('/portalx', '/portal'), '/portal');
  assert.equal(safeRedirectPath(null, '/admin'), '/admin');
});

test('JSON-LD can never close its <script> tag', () => {
  const out = jsonLdScript({ name: '</script><script>alert(1)</script>', text: '<!-- x -->' });
  assert.doesNotMatch(out, /<\/script|<!--/i);
  assert.deepEqual(JSON.parse(out), { name: '</script><script>alert(1)</script>', text: '<!-- x -->' });
});

test('embedded forms (e.g. GoHighLevel) can submit but not navigate the page on their own', () => {
  const out = sanitizeBlockHtml('<iframe src="https://api.leadconnectorhq.com/widget/form/abc"></iframe>');
  const sandbox = /sandbox="([^"]*)"/.exec(out)?.[1] ?? '';
  assert.match(sandbox, /\ballow-forms\b/);
  assert.match(sandbox, /\ballow-top-navigation-by-user-activation\b/);
  assert.doesNotMatch(sandbox, /\ballow-top-navigation\b(?!-)/);
});
