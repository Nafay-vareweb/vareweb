// Ordered content blocks — the source of truth stored in BlogPost.content
// (JSON column). This is what makes "insert an image on any line" possible:
// the editor renders one row per block with an inserter between every pair.

export interface ParagraphBlock {
  id: string;
  type: 'paragraph';
  /** Sanitized inline HTML: <b>/<strong>/<i>/<em>/<a>/<code> only. */
  html: string;
}

export interface HeadingBlock {
  id: string;
  type: 'heading2' | 'heading3';
  text: string;
}

export interface ImageBlock {
  id: string;
  type: 'image';
  src: string;
  alt: string;
  caption?: string;
}

export interface QuoteBlock {
  id: string;
  type: 'quote';
  html: string;
  cite?: string;
}

export interface ListBlock {
  id: string;
  type: 'list';
  style: 'bullet' | 'number';
  items: string[];
}

export interface TableBlock {
  id: string;
  type: 'table';
  headers: string[];
  rows: string[][];
}

export interface FaqBlock {
  id: string;
  type: 'faq';
  items: { question: string; answer: string }[];
}

export interface DividerBlock {
  id: string;
  type: 'divider';
}

export interface HtmlBlock {
  id: string;
  type: 'html';
  /** Raw HTML, sanitized (script/style/event-handlers stripped) before render. */
  html: string;
}

export type Block =
  | ParagraphBlock
  | HeadingBlock
  | ImageBlock
  | QuoteBlock
  | ListBlock
  | TableBlock
  | FaqBlock
  | DividerBlock
  | HtmlBlock;

export const BLOCK_TYPE_LABELS: Record<Block['type'], string> = {
  paragraph: 'Paragraph',
  heading2: 'Heading',
  heading3: 'Subheading',
  image: 'Image',
  quote: 'Quote',
  list: 'List',
  table: 'Table',
  faq: 'FAQ',
  divider: 'Divider',
  html: 'HTML',
};

let counter = 0;
export function newBlockId(): string {
  counter += 1;
  return `blk_${Date.now().toString(36)}_${counter}`;
}

export function emptyBlock(type: Block['type']): Block {
  const id = newBlockId();
  switch (type) {
    case 'paragraph':
      return { id, type, html: '' };
    case 'heading2':
    case 'heading3':
      return { id, type, text: '' };
    case 'image':
      return { id, type, src: '', alt: '' };
    case 'quote':
      return { id, type, html: '' };
    case 'list':
      return { id, type, style: 'bullet', items: [''] };
    case 'table':
      return { id, type, headers: ['', ''], rows: [['', '']] };
    case 'faq':
      return { id, type, items: [{ question: '', answer: '' }] };
    case 'divider':
      return { id, type };
    case 'html':
      return { id, type, html: '' };
  }
}
