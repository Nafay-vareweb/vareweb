'use client';

import { useState } from 'react';
import {
  Plus,
  Pilcrow,
  Heading2,
  Heading3,
  Image as ImageIcon,
  Quote,
  List,
  Table2,
  HelpCircle,
  Minus,
  Code2,
  type LucideIcon,
} from 'lucide-react';
import type { Block } from '@/lib/blocks/types';

const OPTIONS: { type: Block['type']; label: string; icon: LucideIcon }[] = [
  { type: 'paragraph', label: 'Paragraph', icon: Pilcrow },
  { type: 'heading2', label: 'Heading', icon: Heading2 },
  { type: 'heading3', label: 'Subheading', icon: Heading3 },
  { type: 'image', label: 'Image', icon: ImageIcon },
  { type: 'quote', label: 'Quote', icon: Quote },
  { type: 'list', label: 'List', icon: List },
  { type: 'table', label: 'Table', icon: Table2 },
  { type: 'faq', label: 'FAQ', icon: HelpCircle },
  { type: 'divider', label: 'Divider', icon: Minus },
  { type: 'html', label: 'HTML', icon: Code2 },
];

interface Props {
  onSelect: (type: Block['type']) => void;
}

/** The "insert a block right here" control — this is what makes it possible
 * to drop an image (or anything else) at any position in the post. */
export default function AddBlockMenu({ onSelect }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex justify-center py-1 group">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center justify-center w-6 h-6 rounded-full border border-dashed transition-colors ${
          open
            ? 'border-vare-purple text-vare-purple opacity-100'
            : 'border-muted-foreground/40 text-muted-foreground opacity-40 group-hover:opacity-100 hover:border-vare-purple hover:text-vare-purple'
        }`}
        aria-label="Insert block here"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute z-20 top-7 flex flex-wrap gap-1 p-2 rounded-lg border bg-popover shadow-lg max-w-xs">
            {OPTIONS.map(({ type, label, icon: Icon }) => (
              <button
                key={type}
                type="button"
                onClick={() => {
                  onSelect(type);
                  setOpen(false);
                }}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium hover:bg-muted whitespace-nowrap"
              >
                <Icon className="w-3.5 h-3.5" /> {label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
