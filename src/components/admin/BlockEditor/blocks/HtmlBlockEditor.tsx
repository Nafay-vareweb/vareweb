'use client';

import { useState } from 'react';
import type { HtmlBlock } from '@/lib/blocks/types';
import { sanitizeBlockHtml } from '@/lib/blocks/sanitize';

interface Props {
  block: HtmlBlock;
  onChange: (block: HtmlBlock) => void;
}

export default function HtmlBlockEditor({ block, onChange }: Props) {
  const [showPreview, setShowPreview] = useState(true);

  return (
    <div>
      <textarea
        value={block.html}
        onChange={(e) => onChange({ ...block, html: e.target.value })}
        placeholder="<div>Paste or write raw HTML…</div>"
        rows={6}
        spellCheck={false}
        className="w-full min-h-[8rem] rounded-md border border-input bg-transparent px-3 py-2 text-sm font-mono leading-relaxed focus:outline-none focus:ring-1 focus:ring-ring resize-y"
      />
      <div className="flex items-center justify-between mt-1.5">
        <span className="text-[10px] text-muted-foreground">
          Renders exactly as written on the published post.
        </span>
        <button
          type="button"
          onClick={() => setShowPreview((v) => !v)}
          className="text-[11px] font-medium text-vare-purple hover:underline flex-shrink-0"
        >
          {showPreview ? 'Hide preview' : 'Show preview'}
        </button>
      </div>
      {showPreview && block.html.trim() && (
        <div
          className="mt-1.5 rounded-md border border-dashed border-input px-3 py-2 prose prose-sm dark:prose-invert max-w-none overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: sanitizeBlockHtml(block.html) }}
        />
      )}
    </div>
  );
}
