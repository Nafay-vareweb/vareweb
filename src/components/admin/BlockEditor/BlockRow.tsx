'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Trash2 } from 'lucide-react';
import type { Block } from '@/lib/blocks/types';
import { BLOCK_TYPE_LABELS } from '@/lib/blocks/types';
import ParagraphBlockEditor from './blocks/ParagraphBlockEditor';
import HeadingBlockEditor from './blocks/HeadingBlockEditor';
import ImageBlockEditor from './blocks/ImageBlockEditor';
import QuoteBlockEditor from './blocks/QuoteBlockEditor';
import ListBlockEditor from './blocks/ListBlockEditor';
import TableBlockEditor from './blocks/TableBlockEditor';
import FaqBlockEditor from './blocks/FaqBlockEditor';
import HtmlBlockEditor from './blocks/HtmlBlockEditor';

interface Props {
  block: Block;
  onChange: (block: Block) => void;
  onRemove: () => void;
  uploadEndpoint?: string;
}

export default function BlockRow({ block, onChange, onRemove, uploadEndpoint }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: block.id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group relative flex gap-2 rounded-lg border p-3 bg-background ${isDragging ? 'opacity-50 z-10' : ''}`}
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground pt-1 flex-shrink-0"
        aria-label="Drag to reorder"
      >
        <GripVertical className="w-4 h-4" />
      </button>
      <div className="flex-1 min-w-0">
        <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
          {BLOCK_TYPE_LABELS[block.type]}
        </div>
        {renderEditor(block, onChange, uploadEndpoint)}
      </div>
      <button
        type="button"
        onClick={onRemove}
        className="text-muted-foreground hover:text-destructive pt-1 flex-shrink-0"
        aria-label="Delete block"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}

function renderEditor(block: Block, onChange: (block: Block) => void, uploadEndpoint?: string) {
  switch (block.type) {
    case 'paragraph':
      return <ParagraphBlockEditor block={block} onChange={onChange} />;
    case 'heading2':
    case 'heading3':
      return <HeadingBlockEditor block={block} onChange={onChange} />;
    case 'image':
      return <ImageBlockEditor block={block} onChange={onChange} uploadEndpoint={uploadEndpoint} />;
    case 'quote':
      return <QuoteBlockEditor block={block} onChange={onChange} />;
    case 'list':
      return <ListBlockEditor block={block} onChange={onChange} />;
    case 'table':
      return <TableBlockEditor block={block} onChange={onChange} />;
    case 'faq':
      return <FaqBlockEditor block={block} onChange={onChange} />;
    case 'divider':
      return <div className="h-px bg-border my-2" />;
    case 'html':
      return <HtmlBlockEditor block={block} onChange={onChange} />;
    default:
      return null;
  }
}
