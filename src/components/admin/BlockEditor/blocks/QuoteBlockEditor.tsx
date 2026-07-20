'use client';

import { useEffect, useRef } from 'react';
import type { QuoteBlock } from '@/lib/blocks/types';
import { sanitizeInlineHtml } from '@/lib/blocks/sanitize';
import { Input } from '@/components/ui/input';

interface Props {
  block: QuoteBlock;
  onChange: (block: QuoteBlock) => void;
}

export default function QuoteBlockEditor({ block, onChange }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) ref.current.innerHTML = block.html;
  }, [block.id]);

  const handleInput = () => {
    if (!ref.current) return;
    onChange({ ...block, html: sanitizeInlineHtml(ref.current.innerHTML) });
  };

  return (
    <div className="space-y-2">
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        onBlur={handleInput}
        data-placeholder="Quote text…"
        className="min-h-[2.5rem] rounded-md border-l-4 border-vare-purple bg-muted/40 px-3 py-2 text-sm italic focus:outline-none empty:before:content-[attr(data-placeholder)] empty:before:text-muted-foreground empty:before:not-italic"
      />
      <Input
        placeholder="Attribution (optional)"
        value={block.cite ?? ''}
        onChange={(e) => onChange({ ...block, cite: e.target.value })}
        className="text-xs"
      />
    </div>
  );
}
