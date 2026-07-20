'use client';

import { useEffect, useRef } from 'react';
import { Bold, Italic, Link as LinkIcon } from 'lucide-react';
import type { ParagraphBlock } from '@/lib/blocks/types';
import { sanitizeInlineHtml } from '@/lib/blocks/sanitize';

interface Props {
  block: ParagraphBlock;
  onChange: (block: ParagraphBlock) => void;
}

// Uncontrolled on purpose: the DOM content is only synced from `block.html`
// when we switch to a genuinely different block (by id), not on every
// keystroke — otherwise re-applying innerHTML from React state on each
// render would reset the caret position mid-typing.
export default function ParagraphBlockEditor({ block, onChange }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) ref.current.innerHTML = block.html;
  }, [block.id]);

  const handleInput = () => {
    if (!ref.current) return;
    onChange({ ...block, html: sanitizeInlineHtml(ref.current.innerHTML) });
  };

  const format = (command: 'bold' | 'italic' | 'createLink') => {
    ref.current?.focus();
    if (command === 'createLink') {
      const url = window.prompt('Link URL (https://...)');
      if (!url) return;
      document.execCommand('createLink', false, url);
    } else {
      document.execCommand(command, false);
    }
    handleInput();
  };

  return (
    <div>
      <div className="flex items-center gap-1 mb-1.5">
        <button type="button" onClick={() => format('bold')} className="p-1.5 rounded hover:bg-muted" aria-label="Bold">
          <Bold className="w-3.5 h-3.5" />
        </button>
        <button type="button" onClick={() => format('italic')} className="p-1.5 rounded hover:bg-muted" aria-label="Italic">
          <Italic className="w-3.5 h-3.5" />
        </button>
        <button type="button" onClick={() => format('createLink')} className="p-1.5 rounded hover:bg-muted" aria-label="Insert link">
          <LinkIcon className="w-3.5 h-3.5" />
        </button>
      </div>
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        onBlur={handleInput}
        data-placeholder="Write a paragraph…"
        className="min-h-[2.5rem] rounded-md border border-input bg-transparent px-3 py-2 text-sm leading-relaxed focus:outline-none focus:ring-1 focus:ring-ring empty:before:content-[attr(data-placeholder)] empty:before:text-muted-foreground"
      />
    </div>
  );
}
