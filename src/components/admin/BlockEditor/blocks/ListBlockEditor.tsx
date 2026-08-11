'use client';

import type { ListBlock } from '@/lib/blocks/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus, X } from 'lucide-react';

interface Props {
  block: ListBlock;
  onChange: (block: ListBlock) => void;
}

export default function ListBlockEditor({ block, onChange }: Props) {
  const setItem = (idx: number, value: string) => {
    const items = [...block.items];
    items[idx] = value;
    onChange({ ...block, items });
  };
  const addItem = () => onChange({ ...block, items: [...block.items, ''] });
  const removeItem = (idx: number) => onChange({ ...block, items: block.items.filter((_, i) => i !== idx) });

  return (
    <div className="space-y-2">
      <div className="flex gap-2 text-xs">
        <button
          type="button"
          onClick={() => onChange({ ...block, style: 'bullet' })}
          className={`px-2 py-1 rounded ${block.style === 'bullet' ? 'bg-vare-purple text-white' : 'bg-muted'}`}
        >
          Bullet
        </button>
        <button
          type="button"
          onClick={() => onChange({ ...block, style: 'number' })}
          className={`px-2 py-1 rounded ${block.style === 'number' ? 'bg-vare-purple text-white' : 'bg-muted'}`}
        >
          Numbered
        </button>
      </div>
      {block.items.map((item, idx) => (
        <div key={idx} className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground w-4 flex-shrink-0">
            {block.style === 'number' ? `${idx + 1}.` : '•'}
          </span>
          <Input value={item} onChange={(e) => setItem(idx, e.target.value)} placeholder="List item" className="text-sm" />
          <button type="button" onClick={() => removeItem(idx)} className="text-muted-foreground hover:text-destructive flex-shrink-0">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={addItem}>
        <Plus className="w-3.5 h-3.5 mr-1" /> Add item
      </Button>
    </div>
  );
}
