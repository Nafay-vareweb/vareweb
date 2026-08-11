'use client';

import type { TableBlock } from '@/lib/blocks/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus, X } from 'lucide-react';

interface Props {
  block: TableBlock;
  onChange: (block: TableBlock) => void;
}

export default function TableBlockEditor({ block, onChange }: Props) {
  const setHeader = (idx: number, value: string) => {
    const headers = [...block.headers];
    headers[idx] = value;
    onChange({ ...block, headers });
  };
  const setCell = (rowIdx: number, colIdx: number, value: string) => {
    const rows = block.rows.map((r) => [...r]);
    rows[rowIdx][colIdx] = value;
    onChange({ ...block, rows });
  };
  const addColumn = () =>
    onChange({ ...block, headers: [...block.headers, ''], rows: block.rows.map((r) => [...r, '']) });
  const removeColumn = (idx: number) =>
    onChange({
      ...block,
      headers: block.headers.filter((_, i) => i !== idx),
      rows: block.rows.map((r) => r.filter((_, i) => i !== idx)),
    });
  const addRow = () => onChange({ ...block, rows: [...block.rows, block.headers.map(() => '')] });
  const removeRow = (idx: number) => onChange({ ...block, rows: block.rows.filter((_, i) => i !== idx) });

  return (
    <div className="space-y-2 overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr>
            {block.headers.map((h, idx) => (
              <th key={idx} className="p-1 align-top">
                <div className="flex items-center gap-1">
                  <Input
                    value={h}
                    onChange={(e) => setHeader(idx, e.target.value)}
                    placeholder={`Column ${idx + 1}`}
                    className="text-xs font-semibold"
                  />
                  {block.headers.length > 1 && (
                    <button type="button" onClick={() => removeColumn(idx)} className="text-muted-foreground hover:text-destructive flex-shrink-0">
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </th>
            ))}
            <th />
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, rowIdx) => (
            <tr key={rowIdx}>
              {row.map((cell, colIdx) => (
                <td key={colIdx} className="p-1 align-top">
                  <Input value={cell} onChange={(e) => setCell(rowIdx, colIdx, e.target.value)} className="text-xs" />
                </td>
              ))}
              <td className="p-1 align-top">
                <button type="button" onClick={() => removeRow(rowIdx)} className="text-muted-foreground hover:text-destructive">
                  <X className="w-3.5 h-3.5" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex gap-2">
        <Button type="button" variant="outline" size="sm" onClick={addColumn}>
          <Plus className="w-3.5 h-3.5 mr-1" /> Column
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={addRow}>
          <Plus className="w-3.5 h-3.5 mr-1" /> Row
        </Button>
      </div>
    </div>
  );
}
