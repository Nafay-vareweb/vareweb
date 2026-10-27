'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Pencil, Trash2 } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { formatDateTime } from '@/lib/format';
import type { IssueRow as IssueRowData } from '@/components/newsletter/types';

export function IssueRow({
  issue,
  busy,
  onToggleReady,
  onEdit,
  onDelete,
}: {
  issue: IssueRowData;
  busy: boolean;
  onToggleReady: (ready: boolean) => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: issue.id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <li ref={setNodeRef} style={style} className={`flex items-center gap-3 px-5 py-3 ${isDragging ? 'z-10 opacity-50' : ''}`}>
      <button type="button" {...attributes} {...listeners} className="shrink-0 cursor-grab text-muted-foreground hover:text-foreground active:cursor-grabbing" aria-label="Drag to reorder">
        <GripVertical className="size-4" />
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{issue.content.subject || 'Untitled'}</p>
        <p className="mt-0.5 truncate text-xs text-muted-foreground">
          {issue.topic ? `${issue.topic} · ` : ''}by {issue.createdByName} · added {formatDateTime(issue.createdAt)}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Switch checked={issue.isReady} disabled={busy} onCheckedChange={onToggleReady} aria-label={`${issue.isReady ? 'Mark not ready' : 'Mark ready to send'}: ${issue.content.subject}`} />
          Ready
        </label>
        <Button size="sm" variant="ghost" onClick={onEdit} aria-label={`Edit ${issue.content.subject}`}>
          <Pencil className="size-3.5" />
        </Button>
        <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-destructive" disabled={busy} onClick={onDelete} aria-label={`Delete ${issue.content.subject}`}>
          <Trash2 className="size-3.5" />
        </Button>
      </div>
    </li>
  );
}
