// Minimal allowlist sanitizer for the inline HTML stored in paragraph/quote
// blocks (bold/italic/link/code only). Deliberately regex-based rather than
// DOM-based so the exact same function works in the browser (editor) and on
// the server (API route + page render) without a jsdom dependency.

const ALLOWED_TAGS = new Set(['b', 'strong', 'i', 'em', 'a', 'code']);

export function sanitizeInlineHtml(html: string): string {
  if (!html) return '';

  // Drop script/style blocks (and their contents) entirely.
  let out = html.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, '');

  out = out.replace(/<\/?([a-zA-Z0-9]+)([^>]*)>/g, (match, rawTag: string, attrs: string) => {
    const tag = rawTag.toLowerCase();
    if (!ALLOWED_TAGS.has(tag)) return '';

    if (match.startsWith('</')) return `</${tag}>`;

    if (tag === 'a') {
      const hrefMatch = attrs.match(/href\s*=\s*"([^"]*)"/i) ?? attrs.match(/href\s*=\s*'([^']*)'/i);
      const href = hrefMatch ? hrefMatch[1] : '';
      const safeHref = /^(https?:|mailto:|\/)/i.test(href) ? href : '#';
      return `<a href="${safeHref.replace(/"/g, '&quot;')}" target="_blank" rel="noopener noreferrer">`;
    }

    return `<${tag}>`;
  });

  return out;
}

// Broader sanitizer for the "HTML" block — admins paste arbitrary markup
// (embeds, custom-formatted sections) and it's dropped into the public page
// largely as-is. Only /api/admin/* routes (see src/middleware.ts) can write
// this, but we still strip script execution vectors as defense in depth in
// case an admin session is ever compromised.
export function sanitizeBlockHtml(html: string): string {
  if (!html) return '';

  let out = html.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, '');

  // Strip event-handler attributes (onclick=, onerror=, ...).
  out = out.replace(/\son[a-z]+\s*=\s*"[^"]*"/gi, '');
  out = out.replace(/\son[a-z]+\s*=\s*'[^']*'/gi, '');
  out = out.replace(/\son[a-z]+\s*=\s*[^\s>]+/gi, '');

  // Neutralize javascript:/vbscript: URIs in href/src.
  out = out.replace(/(href|src)(\s*=\s*)"\s*(javascript|vbscript):[^"]*"/gi, '$1$2"#"');
  out = out.replace(/(href|src)(\s*=\s*)'\s*(javascript|vbscript):[^']*'/gi, "$1$2'#'");

  return out;
}
