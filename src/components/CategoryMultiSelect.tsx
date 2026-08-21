'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Plus, X } from 'lucide-react';
import { Input } from '@/components/ui/input';

// BlogPost.category is stored as a single comma-joined string (see
// src/lib/server/blogCategories.ts for why) — this component edits that
// same string as a click-to-open multi-select: check any number of existing
// categories, or type a new one. Shared by the admin and employee-portal
// blog post forms.
export function CategoryMultiSelect({
  value,
  onChange,
  categoriesApiUrl,
}: {
  /** Comma-joined category string, e.g. "Designing, Web Design". */
  value: string;
  onChange: (next: string) => void;
  categoriesApiUrl: string;
}) {
  const [open, setOpen] = useState(false);
  const [known, setKnown] = useState<string[]>([]);
  const [customInput, setCustomInput] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch(categoriesApiUrl).then((r) => r.json()).then((d) => d.ok && setKnown(d.categories));
  }, [categoriesApiUrl]);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const selected = value
    .split(',')
    .map((c) => c.trim())
    .filter(Boolean);

  const toggle = (category: string) => {
    const next = selected.includes(category) ? selected.filter((c) => c !== category) : [...selected, category];
    onChange(next.join(', '));
  };

  const addCustom = () => {
    const trimmed = customInput.trim();
    if (!trimmed || selected.includes(trimmed)) {
      setCustomInput('');
      return;
    }
    onChange([...selected, trimmed].join(', '));
    setCustomInput('');
    if (!known.includes(trimmed)) setKnown((prev) => [...prev, trimmed].sort((a, b) => a.localeCompare(b)));
  };

  // Union so a category only present in `value` (e.g. legacy data not yet
  // reflected in the distinct-categories list) still shows as checked.
  const allOptions = Array.from(new Set([...known, ...selected])).sort((a, b) => a.localeCompare(b));

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full min-h-9 rounded-md border border-input bg-transparent px-3 py-1.5 text-xs flex items-center justify-between gap-2 flex-wrap"
      >
        {selected.length === 0 ? (
          <span className="text-muted-foreground">Select categories…</span>
        ) : (
          <span className="flex flex-wrap gap-1">
            {selected.map((c) => (
              <span key={c} className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-muted text-[11px] font-medium">
                {c}
                <X
                  className="w-2.5 h-2.5 cursor-pointer hover:text-destructive"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(c);
                  }}
                />
              </span>
            ))}
          </span>
        )}
        <ChevronDown className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
      </button>

      {open && (
        <div className="absolute z-20 mt-1 w-full min-w-56 rounded-md border bg-background shadow-lg p-2 space-y-1 max-h-64 overflow-y-auto">
          {allOptions.length === 0 ? (
            <p className="text-xs text-muted-foreground px-1.5 py-1">No categories yet — add one below.</p>
          ) : (
            allOptions.map((c) => (
              <label key={c} className="flex items-center gap-2 px-1.5 py-1 rounded hover:bg-muted cursor-pointer text-xs">
                <input type="checkbox" checked={selected.includes(c)} onChange={() => toggle(c)} className="w-3.5 h-3.5 rounded accent-vare-purple" />
                {c}
              </label>
            ))
          )}
          <div className="flex gap-1.5 pt-1.5 border-t">
            <Input
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addCustom();
                }
              }}
              placeholder="Add new category..."
              className="h-7 text-xs"
            />
            <button
              type="button"
              onClick={addCustom}
              disabled={!customInput.trim()}
              className="p-1.5 rounded bg-muted hover:bg-muted/70 disabled:opacity-40 flex-shrink-0"
              aria-label="Add category"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
