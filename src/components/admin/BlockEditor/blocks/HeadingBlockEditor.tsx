'use client';

import type { HeadingBlock } from '@/lib/blocks/types';
import { Input } from '@/components/ui/input';

interface Props {
  block: HeadingBlock;
  onChange: (block: HeadingBlock) => void;
}

export default function HeadingBlockEditor({ block, onChange }: Props) {
  return (
    <Input
      value={block.text}
      onChange={(e) => onChange({ ...block, text: e.target.value })}
      placeholder={block.type === 'heading2' ? 'Heading' : 'Subheading'}
      className={block.type === 'heading2' ? 'text-lg font-bold' : 'text-base font-semibold'}
    />
  );
}
