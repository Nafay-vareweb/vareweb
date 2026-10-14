import { Parser } from 'htmlparser2';
import { IFRAME_HOSTS } from '@/lib/embedHosts';

// Allowlist HTML sanitizer for blog content, shared by the editors (browser)
// and the API/page render (server). The markup is parsed with htmlparser2
// and then *re-serialized*: only allowlisted tags and attributes are written
// back, every text node and attribute value is escaped, and URLs are checked
// after entity decoding. Nothing from the input is ever copied through raw,
// so malformed or deliberately tricky markup (unclosed tags,
// "<img/onerror=…>", entity-encoded "javascript:", srcdoc, SVG/MathML
// payloads) can't produce anything the allowlist didn't generate.

type AttrRule = (value: string, tag: string) => string | null;

interface Policy {
  /** tag → attribute rules (global rules are merged in). */
  tags: Record<string, Record<string, AttrRule>>;
  /** Attributes allowed on every allowed tag. */
  global: Record<string, AttrRule>;
  /** Called for every allowed opening tag to add/override attributes. */
  finalize?: (tag: string, attrs: Map<string, string>) => void;
}

// Elements whose content must go too — not just the tag.
const DROP_WITH_CONTENT = new Set([
  'script', 'style', 'template', 'noscript', 'noembed', 'noframes', 'textarea', 'title', 'xmp',
  'plaintext', 'object', 'embed', 'applet', 'svg', 'math', 'select', 'option', 'head', 'frameset', 'frame',
]);

const VOID_TAGS = new Set(['br', 'hr', 'img', 'col', 'source', 'wbr', 'area', 'input', 'link', 'meta', 'base', 'track', 'param', 'embed']);

function escapeText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escapeAttr(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ── Attribute rules ─────────────────────────────────────────────────

const SAFE_SCHEMES = new Set(['http', 'https', 'mailto', 'tel']);

/**
 * Returns the URL if it is relative or uses an allowed scheme. Browsers
 * ignore tabs/newlines inside URLs and leading control characters, so those
 * are removed before the scheme is checked ("java\tscript:" is javascript:).
 */
export function cleanUrl(raw: string, opts: { allowDataImage?: boolean } = {}): string | null {
  const value = raw.replace(/[\u0000-\u001f\u007f]+/g, '').trim();
  if (!value) return null;
  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(value)?.[1]?.toLowerCase();
  if (!scheme) return value.length <= 2048 ? value : null;
  if (SAFE_SCHEMES.has(scheme)) return value.length <= 2048 ? value : null;
  if (scheme === 'data' && opts.allowDataImage && /^data:image\/(png|jpe?g|gif|webp|avif);base64,[a-z0-9+/=\s]+$/i.test(value)) return value;
  return null;
}

const url: AttrRule = (v) => cleanUrl(v);
const imageUrl: AttrRule = (v) => cleanUrl(v, { allowDataImage: true });
const text = (max = 500): AttrRule => (v) => v.slice(0, max);
const integer: AttrRule = (v) => (/^\d{1,5}%?$/.test(v.trim()) ? v.trim() : null);
const oneOf = (...allowed: string[]): AttrRule => (v) => (allowed.includes(v.trim().toLowerCase()) ? v.trim().toLowerCase() : null);
const flag: AttrRule = () => '';

const srcset: AttrRule = (v) => {
  const parts = v.split(',').map((p) => p.trim()).filter(Boolean);
  const clean: string[] = [];
  for (const part of parts.slice(0, 20)) {
    const [candidate, descriptor] = part.split(/\s+/, 2);
    const u = cleanUrl(candidate);
    if (!u || (descriptor && !/^\d+(\.\d+)?[wx]$/.test(descriptor))) return null;
    clean.push(descriptor ? `${u} ${descriptor}` : u);
  }
  return clean.length ? clean.join(', ') : null;
};

// Names the site's own scripts read from `window` — an element with one of
// these ids would shadow the global (DOM clobbering) and break analytics.
const RESERVED_IDS = /^(datalayer|gtag|fbq|_fbq|google_tag_manager|google_tag_data|ga|leadconnector.*|__.*|next.*|react.*|webpack.*|location|document|window|self|top|parent|opener|frames|name|history|navigator)$/i;
const id: AttrRule = (v) => {
  const value = v.trim();
  return /^[A-Za-z][\w-]{0,79}$/.test(value) && !RESERVED_IDS.test(value) ? value : null;
};

const className: AttrRule = (v) => {
  const classes = v.split(/\s+/).filter((c) => /^[\w:/.[\]%-]{1,60}$/.test(c));
  return classes.length ? classes.slice(0, 30).join(' ') : null;
};

// Presentation-only CSS. Anything that can load a resource, run legacy
// script hooks, or lift content out of the article (fixed overlays) is
// removed declaration by declaration.
const STYLE_PROPERTIES = new Set([
  'text-align', 'color', 'background', 'background-color', 'font-family', 'font-weight', 'font-style', 'font-size',
  'text-decoration', 'text-transform', 'line-height', 'letter-spacing', 'vertical-align', 'white-space',
  'width', 'height', 'max-width', 'min-width', 'max-height', 'min-height', 'aspect-ratio', 'object-fit', 'box-sizing',
  'margin', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left',
  'padding', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
  'border', 'border-top', 'border-right', 'border-bottom', 'border-left', 'border-color', 'border-style',
  'border-width', 'border-radius', 'border-collapse', 'box-shadow', 'list-style-type', 'display', 'float', 'clear',
  'flex', 'flex-direction', 'flex-wrap', 'align-items', 'justify-content', 'gap', 'row-gap', 'column-gap',
]);
const style: AttrRule = (v) => {
  const kept: string[] = [];
  for (const declaration of v.split(';')) {
    const colon = declaration.indexOf(':');
    if (colon < 0) continue;
    const prop = declaration.slice(0, colon).trim().toLowerCase();
    const value = declaration.slice(colon + 1).trim();
    if (!STYLE_PROPERTIES.has(prop) || !value || value.length > 200) continue;
    if (/url\s*\(|expression|javascript|vbscript|behavior|binding|@import|[<>\\{}]|\/\*/i.test(value)) continue;
    if (prop === 'display' && !/^(block|inline|inline-block|flex|grid|none|table|table-cell|list-item)$/i.test(value)) continue;
    kept.push(`${prop}: ${value}`);
  }
  return kept.length ? kept.join('; ') : null;
};

// Third-party players that may be embedded. Everything else (including
// srcdoc and same-site URLs) is dropped.
const iframeSrc: AttrRule = (v) => {
  const value = cleanUrl(v);
  if (!value) return null;
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== 'https:' || !(IFRAME_HOSTS as readonly string[]).includes(parsed.hostname.toLowerCase())) return null;
    if (parsed.hostname.endsWith('google.com') && !/^\/(maps|calendar|forms|document|presentation|spreadsheets)/.test(parsed.pathname)) return null;
    return parsed.toString();
  } catch {
    return null;
  }
};
const IFRAME_ALLOW = new Set(['accelerometer', 'autoplay', 'clipboard-write', 'encrypted-media', 'gyroscope', 'picture-in-picture', 'web-share', 'fullscreen']);
const iframeAllow: AttrRule = (v) => {
  const tokens = v.split(';').map((t) => t.trim().toLowerCase()).filter((t) => IFRAME_ALLOW.has(t));
  return tokens.length ? tokens.join('; ') : null;
};

const GLOBAL_ATTRS: Record<string, AttrRule> = {
  class: className,
  id,
  title: text(300),
  style,
  dir: oneOf('ltr', 'rtl', 'auto'),
  lang: (v) => (/^[a-z]{2,3}(-[a-z0-9]{2,8})*$/i.test(v.trim()) ? v.trim() : null),
  role: oneOf('note', 'presentation', 'img', 'figure', 'list', 'listitem', 'table', 'heading', 'separator'),
  'aria-label': text(300),
  'aria-hidden': oneOf('true', 'false'),
  'aria-describedby': id,
};

const cellAttrs = { colspan: integer, rowspan: integer, scope: oneOf('row', 'col', 'rowgroup', 'colgroup'), align: oneOf('left', 'center', 'right'), width: integer };

const BLOCK_TAGS: Policy['tags'] = {
  a: { href: url, target: oneOf('_blank', '_self'), rel: text(100) },
  abbr: {}, b: {}, strong: {}, i: {}, em: {}, u: {}, s: {}, del: { cite: url }, ins: { cite: url }, mark: {}, small: {},
  sub: {}, sup: {}, code: {}, kbd: {}, samp: {}, var: {}, pre: {}, br: {}, hr: {}, wbr: {}, span: {}, div: {},
  p: { align: oneOf('left', 'center', 'right', 'justify') },
  h1: {}, h2: {}, h3: {}, h4: {}, h5: {}, h6: {},
  blockquote: { cite: url }, q: { cite: url }, cite: {},
  ul: {}, ol: { start: integer, reversed: flag, type: oneOf('1', 'a', 'A', 'i', 'I') }, li: { value: integer },
  dl: {}, dt: {}, dd: {},
  figure: {}, figcaption: {}, picture: {},
  img: {
    src: imageUrl, srcset, sizes: text(200), alt: text(500), width: integer, height: integer,
    loading: oneOf('lazy', 'eager'), decoding: oneOf('async', 'sync', 'auto'),
  },
  source: { src: url, srcset, type: text(60), media: text(200), sizes: text(200) },
  video: { src: url, poster: imageUrl, controls: flag, width: integer, height: integer, muted: flag, loop: flag, playsinline: flag, preload: oneOf('none', 'metadata', 'auto') },
  audio: { src: url, controls: flag, preload: oneOf('none', 'metadata', 'auto') },
  iframe: {
    src: iframeSrc, width: integer, height: integer, allow: iframeAllow, allowfullscreen: flag, frameborder: integer,
    loading: oneOf('lazy', 'eager'), referrerpolicy: oneOf('no-referrer', 'strict-origin-when-cross-origin', 'origin'),
  },
  table: { width: integer }, caption: {}, thead: {}, tbody: {}, tfoot: {}, tr: {}, th: cellAttrs, td: cellAttrs,
  col: { span: integer, width: integer }, colgroup: { span: integer },
  details: { open: flag }, summary: {}, time: { datetime: text(60) },
  section: {}, article: {}, aside: {}, header: {}, footer: {}, center: {},
};

const BLOCK_POLICY: Policy = {
  tags: BLOCK_TAGS,
  global: GLOBAL_ATTRS,
  finalize(tag, attrs) {
    if (tag === 'a' && attrs.get('target') === '_blank') attrs.set('rel', 'noopener noreferrer');
    if (tag === 'a' && attrs.has('rel')) {
      const rel = (attrs.get('rel') ?? '').split(/\s+/).filter((r) => /^(nofollow|noopener|noreferrer|sponsored|ugc|external)$/i.test(r));
      if (attrs.get('target') === '_blank') rel.push('noopener', 'noreferrer');
      const unique = [...new Set(rel.map((r) => r.toLowerCase()))];
      if (unique.length) attrs.set('rel', unique.join(' '));
      else attrs.delete('rel');
    }
    if (tag === 'iframe') {
      // Allowlisted cross-origin players/widgets only. They keep what they
      // need to work (scripts, their own cookies, forms for embedded
      // GoHighLevel forms/booking, popups such as 'Watch on YouTube'), but
      // can only navigate this page when the visitor clicks inside them.
      attrs.set(
        'sandbox',
        'allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-presentation allow-top-navigation-by-user-activation'
      );
      if (!attrs.has('loading')) attrs.set('loading', 'lazy');
    }
  },
};

const INLINE_POLICY: Policy = {
  tags: { b: {}, strong: {}, i: {}, em: {}, a: { href: url }, code: {}, br: {} },
  global: {},
  finalize(tag, attrs) {
    if (tag === 'a') {
      if (!attrs.has('href')) attrs.set('href', '#');
      attrs.set('target', '_blank');
      attrs.set('rel', 'noopener noreferrer');
    }
  },
};

function sanitize(html: string, policy: Policy): string {
  if (!html) return '';
  let out = '';
  // Depth inside an element whose whole content is being dropped.
  let skipDepth = 0;
  const skipStack: string[] = [];
  // For every open tag, whether we emitted it (so its close tag matches).
  const emitted: boolean[] = [];

  const parser = new Parser(
    {
      onopentag(name, attribs) {
        if (skipDepth > 0) {
          if (!VOID_TAGS.has(name)) {
            skipStack.push(name);
            skipDepth++;
          }
          emitted.push(false);
          return;
        }
        if (DROP_WITH_CONTENT.has(name)) {
          if (!VOID_TAGS.has(name)) {
            skipStack.push(name);
            skipDepth++;
          }
          emitted.push(false);
          return;
        }
        const tagRules = policy.tags[name];
        if (!tagRules) {
          emitted.push(false); // unknown tag: unwrap, keep its text
          return;
        }
        const attrs = new Map<string, string>();
        for (const [rawName, rawValue] of Object.entries(attribs)) {
          const attrName = rawName.toLowerCase();
          const rule = tagRules[attrName] ?? policy.global[attrName];
          if (!rule) continue;
          const value = rule(rawValue ?? '', name);
          if (value !== null) attrs.set(attrName, value);
        }
        policy.finalize?.(name, attrs);
        if (name === 'iframe' && !attrs.has('src')) {
          // A frame without an allowed player URL is dropped along with its fallback content.
          skipStack.push(name);
          skipDepth++;
          emitted.push(false);
          return;
        }
        if (name === 'img' && !attrs.has('src') && !attrs.has('srcset')) {
          emitted.push(false);
          return;
        }
        let tagHtml = `<${name}`;
        for (const [k, v] of attrs) tagHtml += v === '' && (tagRules[k] === flag || policy.global[k] === flag) ? ` ${k}` : ` ${k}="${escapeAttr(v)}"`;
        out += `${tagHtml}>`;
        // An iframe's inline content is fallback markup; browsers treat it as raw text.
        if (name === 'iframe') {
          out += '</iframe>';
          skipStack.push(name);
          skipDepth++;
          emitted.push(false);
          return;
        }
        emitted.push(!VOID_TAGS.has(name));
      },
      ontext(chunk) {
        if (skipDepth === 0) out += escapeText(chunk);
      },
      onclosetag(name) {
        const wasEmitted = emitted.pop();
        if (skipDepth > 0) {
          if (skipStack[skipStack.length - 1] === name) {
            skipStack.pop();
            skipDepth--;
          }
          return;
        }
        if (wasEmitted) out += `</${name}>`;
      },
    },
    { decodeEntities: true, lowerCaseTags: true, lowerCaseAttributeNames: true, recognizeSelfClosing: true }
  );
  parser.write(html);
  parser.end();
  return out;
}

/** Paragraph/quote blocks: bold, italic, code, line breaks and links only. */
export function sanitizeInlineHtml(html: string): string {
  return sanitize(html, INLINE_POLICY);
}

/**
 * The "HTML" block and imported article markup: rich formatting, tables,
 * images and allowlisted video/map embeds — but no scripts, event handlers,
 * forms, styles that load resources, or javascript:/data: links.
 */
export function sanitizeBlockHtml(html: string): string {
  return sanitize(html, BLOCK_POLICY);
}
