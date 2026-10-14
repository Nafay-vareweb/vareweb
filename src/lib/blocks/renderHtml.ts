import type { Block } from './types';
import { cleanUrl, sanitizeInlineHtml, sanitizeBlockHtml } from './sanitize';

// Safe for text nodes AND quoted attribute values.
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Renders blocks to the exact tag shapes BlogPostClient.tsx already expects
 * from its WordPress-era `dangerouslySetInnerHTML` pipeline: plain <h2>/<h3>
 * (ids are injected at render time, not here), <p>, an <img> styled the same
 * way the old cleanWPContent() did, <blockquote>, <ul>/<ol>, <table>, <hr>.
 * This means the public blog page's content rendering, TOC extraction, and
 * reading-time logic need no changes at all.
 */
export function blocksToHtml(blocks: Block[]): string {
  return blocks.map(renderBlock).filter(Boolean).join('\n');
}

function renderBlock(block: Block): string {
  switch (block.type) {
    case 'paragraph': {
      const html = sanitizeInlineHtml(block.html).trim();
      return html ? `<p>${html}</p>` : '';
    }
    case 'heading2':
      return block.text.trim() ? `<h2>${escapeHtml(block.text)}</h2>` : '';
    case 'heading3':
      return block.text.trim() ? `<h3>${escapeHtml(block.text)}</h3>` : '';
    case 'image': {
      // Only http(s)/relative image URLs (or inline raster data) — never javascript: etc.
      const src = block.src ? cleanUrl(block.src, { allowDataImage: true }) : null;
      if (!src) return '';
      const img = `<img src="${escapeHtml(src)}" alt="${escapeHtml(block.alt || '')}" loading="lazy" decoding="async" style="max-width:100%;height:auto;border-radius:8px" />`;
      return block.caption
        ? `<figure>${img}<figcaption>${escapeHtml(block.caption)}</figcaption></figure>`
        : img;
    }
    case 'quote': {
      const html = sanitizeInlineHtml(block.html).trim();
      if (!html) return '';
      const cite = block.cite ? `<cite>${escapeHtml(block.cite)}</cite>` : '';
      return `<blockquote><p>${html}</p>${cite}</blockquote>`;
    }
    case 'list': {
      const items = block.items.filter((i) => i.trim());
      if (!items.length) return '';
      const tag = block.style === 'number' ? 'ol' : 'ul';
      return `<${tag}>${items.map((i) => `<li>${escapeHtml(i)}</li>`).join('')}</${tag}>`;
    }
    case 'table': {
      const hasHeaders = block.headers.some((h) => h.trim());
      const hasRows = block.rows.some((row) => row.some((cell) => cell.trim()));
      if (!hasHeaders && !hasRows) return '';
      const thead = hasHeaders
        ? `<thead><tr>${block.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>`
        : '';
      const tbody = `<tbody>${block.rows
        .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
        .join('')}</tbody>`;
      return `<table>${thead}${tbody}</table>`;
    }
    case 'faq': {
      const items = block.items.filter((i) => i.question.trim());
      if (!items.length) return '';
      return [
        '<h2>Frequently Asked Questions</h2>',
        ...items.map((i) => `<h3>${escapeHtml(i.question)}</h3><p>${escapeHtml(i.answer)}</p>`),
      ].join('\n');
    }
    case 'divider':
      return '<hr />';
    case 'html':
      return sanitizeBlockHtml(block.html).trim();
    default:
      return '';
  }
}

/** Flat FAQ pairs pulled out of any `faq` blocks — used to build FAQPage JSON-LD. */
export function blocksToFaqPairs(blocks: Block[]): { question: string; answer: string }[] {
  return blocks
    .filter((b): b is Extract<Block, { type: 'faq' }> => b.type === 'faq')
    .flatMap((b) => b.items.filter((i) => i.question.trim() && i.answer.trim()));
}

export function estimateReadingMinutes(blocks: Block[]): number {
  const text = blocksToHtml(blocks).replace(/<[^>]*>/g, ' ');
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
