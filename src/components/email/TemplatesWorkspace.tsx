'use client';

import { cn } from '@/lib/utils';
import { StatusPill } from '@/components/console/primitives';
import { TemplateEditor, type EditableTemplate } from '@/components/email/TemplateEditor';

/**
 * Template list + editor, shared by the admin "Automated emails" page and
 * the portal page for employees with the Automated Emails role. The caller
 * owns loading and the selected key (kept in the URL).
 */
export function TemplatesWorkspace({
  templates,
  selectedKey,
  onSelect,
  onSaved,
  apiBase,
  testRecipient,
  lockTestRecipient,
  autoRepliesEnabled,
}: {
  templates: EditableTemplate[] | null;
  selectedKey: string | null;
  onSelect: (key: string) => void;
  onSaved: (update: Partial<EditableTemplate> & { key: string }) => void;
  apiBase: string;
  testRecipient: string | null;
  lockTestRecipient?: boolean;
  autoRepliesEnabled: boolean;
}) {
  if (!templates) return <div className="h-96 animate-pulse rounded-xl bg-muted" />;
  const selected = templates.find((t) => t.key === selectedKey) ?? templates[0] ?? null;

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[260px_minmax(0,1fr)]">
      <nav aria-label="Email templates" className="rounded-xl border bg-card p-2 lg:self-start">
        <ul className="space-y-0.5">
          {templates.map((t) => {
            const active = t.key === selected?.key;
            return (
              <li key={t.key}>
                <button
                  type="button"
                  onClick={() => onSelect(t.key)}
                  aria-current={active ? 'true' : undefined}
                  className={cn(
                    'w-full rounded-lg px-3 py-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/60',
                    active ? 'bg-accent text-accent-foreground' : 'hover:bg-muted'
                  )}
                >
                  <span className="flex items-center gap-2 text-sm font-medium">
                    <span className="truncate">{t.name}</span>
                    {!t.enabled && <StatusPill tone="neutral">Off</StatusPill>}
                    {t.enabled && t.customized && <StatusPill tone="brand">Edited</StatusPill>}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-muted-foreground">{t.form}</span>
                </button>
              </li>
            );
          })}
        </ul>
        {!autoRepliesEnabled && (
          <p className="m-2 rounded-md bg-muted px-2.5 py-2 text-xs text-muted-foreground">
            All confirmation emails are paused in Settings{lockTestRecipient ? ' by an admin' : ''}.
          </p>
        )}
      </nav>
      {selected && (
        <TemplateEditor
          key={selected.key}
          template={selected}
          apiBase={apiBase}
          testRecipient={testRecipient}
          lockTestRecipient={lockTestRecipient}
          onSaved={onSaved}
        />
      )}
    </div>
  );
}
