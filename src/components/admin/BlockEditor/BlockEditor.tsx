'use client';

import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import type { Block } from '@/lib/blocks/types';
import { emptyBlock } from '@/lib/blocks/types';
import BlockRow from './BlockRow';
import AddBlockMenu from './AddBlockMenu';

interface Props {
  blocks: Block[];
  onChange: (blocks: Block[]) => void;
  uploadEndpoint?: string;
}

export default function BlockEditor({ blocks, onChange, uploadEndpoint }: Props) {
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const updateBlock = (id: string, next: Block) => {
    onChange(blocks.map((b) => (b.id === id ? next : b)));
  };

  const removeBlock = (id: string) => {
    onChange(blocks.filter((b) => b.id !== id));
  };

  const insertBlockAt = (index: number, type: Block['type']) => {
    const block = emptyBlock(type);
    const next = [...blocks];
    next.splice(index, 0, block);
    onChange(next);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = blocks.findIndex((b) => b.id === active.id);
    const newIndex = blocks.findIndex((b) => b.id === over.id);
    if (oldIndex < 0 || newIndex < 0) return;
    onChange(arrayMove(blocks, oldIndex, newIndex));
  };

  return (
    <div>
      <AddBlockMenu onSelect={(type) => insertBlockAt(0, type)} />
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={blocks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
          {blocks.map((block, index) => (
            <div key={block.id}>
              <BlockRow
                block={block}
                onChange={(next) => updateBlock(block.id, next)}
                onRemove={() => removeBlock(block.id)}
                uploadEndpoint={uploadEndpoint}
              />
              <AddBlockMenu onSelect={(type) => insertBlockAt(index + 1, type)} />
            </div>
          ))}
        </SortableContext>
      </DndContext>
      {blocks.length === 0 && (
        <p className="text-sm text-muted-foreground py-8 text-center">No content yet — click + above to add your first block.</p>
      )}
    </div>
  );
}
