'use client';

import type { FaqBlock } from '@/lib/blocks/types';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Plus, X } from 'lucide-react';

interface Props {
  block: FaqBlock;
  onChange: (block: FaqBlock) => void;
}

export default function FaqBlockEditor({ block, onChange }: Props) {
  const setItem = (idx: number, patch: Partial<{ question: string; answer: string }>) => {
    const items = block.items.map((it, i) => (i === idx ? { ...it, ...patch } : it));
    onChange({ ...block, items });
  };
  const addItem = () => onChange({ ...block, items: [...block.items, { question: '', answer: '' }] });
  const removeItem = (idx: number) => onChange({ ...block, items: block.items.filter((_, i) => i !== idx) });

  return (
    <div className="space-y-3">
      {block.items.map((item, idx) => (
        <div key={idx} className="rounded-md border p-2 space-y-1.5">
          <div className="flex items-center gap-2">
            <Input
              value={item.question}
              onChange={(e) => setItem(idx, { question: e.target.value })}
              placeholder="Question"
              className="text-sm font-medium"
            />
            <button type="button" onClick={() => removeItem(idx)} className="text-muted-foreground hover:text-destructive flex-shrink-0">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <Textarea
            value={item.answer}
            onChange={(e) => setItem(idx, { answer: e.target.value })}
            placeholder="Answer"
            rows={2}
            className="text-sm"
          />
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={addItem}>
        <Plus className="w-3.5 h-3.5 mr-1" /> Add question
      </Button>
    </div>
  );
}
