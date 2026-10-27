'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { Mail, Pencil, Plus, Rss, Users, Wand2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { EmptyState, ErrorState, PageHeader, Panel, StatusPill } from '@/components/console/primitives';
import { selectClassName } from '@/components/leads/leadUi';
import { formatDateTime } from '@/lib/format';
import { ContentEditorDialog } from '@/components/newsletter/ContentEditorDialog';
import { IssueRow } from '@/components/newsletter/IssueRow';
import { NewsletterAutomationPanel } from '@/components/newsletter/NewsletterAutomationPanel';
import { EMPTY_CONTENT, type IssueRow as IssueRowData, type NewsletterContent, type StepRow, type SubscriberList, type SubscriberStatus } from '@/components/newsletter/types';

// Shared by /admin/newsletter and /portal/newsletter (NEWSLETTER role) —
// `apiBase` points at the matching, separately-authorized API, same
// twin-surface pattern as PromoBannerManager.

export default function NewsletterManager({ apiBase }: { apiBase: string }) {
  // ── Subscribers ──────────────────────────────────────────────────────
  const [subs, setSubs] = useState<SubscriberList | null>(null);
  const [subsError, setSubsError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<SubscriberStatus | ''>('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const loadSubs = useCallback(async () => {
    try {
      const params = new URLSearchParams({ page: String(page), pageSize: '25' });
      if (statusFilter) params.set('status', statusFilter);
      if (search.trim()) params.set('search', search.trim());
      const res = await fetch(`${apiBase}/subscribers?${params}`, { cache: 'no-store' });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not load subscribers.');
      setSubs(json);
      setSubsError(null);
    } catch (err) {
      setSubsError(err instanceof Error ? err.message : 'Could not load subscribers.');
    }
  }, [apiBase, page, statusFilter, search]);

  useEffect(() => {
    loadSubs();
  }, [loadSubs]);

  // ── Welcome-series steps ─────────────────────────────────────────────
  const [steps, setSteps] = useState<StepRow[] | null>(null);
  const [stepsError, setStepsError] = useState<string | null>(null);
  const [editingStep, setEditingStep] = useState<StepRow | null>(null);
  const [stepSaving, setStepSaving] = useState(false);

  const loadSteps = useCallback(async () => {
    try {
      const res = await fetch(`${apiBase}/steps`, { cache: 'no-store' });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not load the welcome series.');
      setSteps(json.steps);
      setStepsError(null);
    } catch (err) {
      setStepsError(err instanceof Error ? err.message : 'Could not load the welcome series.');
    }
  }, [apiBase]);

  useEffect(() => {
    loadSteps();
  }, [loadSteps]);

  const toggleStepEnabled = async (day: number, enabled: boolean) => {
    try {
      const res = await fetch(`${apiBase}/steps/${day}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ enabled }) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not update.');
      toast.success(`Day ${day} ${enabled ? 'enabled' : 'disabled'}`);
      await loadSteps();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not update.');
    }
  };

  const saveStep = async (day: number, content: NewsletterContent) => {
    setStepSaving(true);
    try {
      const res = await fetch(`${apiBase}/steps/${day}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ content }) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not save.');
      toast.success(`Day ${day} saved`);
      setEditingStep(null);
      await loadSteps();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not save.');
    } finally {
      setStepSaving(false);
    }
  };

  // ── Ongoing-cadence content queue ────────────────────────────────────
  const [issues, setIssues] = useState<IssueRowData[] | null>(null);
  const [issuesError, setIssuesError] = useState<string | null>(null);
  const [issueEditor, setIssueEditor] = useState<{ open: boolean; issue: IssueRowData | null }>({ open: false, issue: null });
  const [issueTopic, setIssueTopic] = useState('');
  const [issueSaving, setIssueSaving] = useState(false);
  const [busyIssueId, setBusyIssueId] = useState<string | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const loadIssues = useCallback(async () => {
    try {
      const res = await fetch(`${apiBase}/issues`, { cache: 'no-store' });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not load the content queue.');
      setIssues(json.issues);
      setIssuesError(null);
    } catch (err) {
      setIssuesError(err instanceof Error ? err.message : 'Could not load the content queue.');
    }
  }, [apiBase]);

  useEffect(() => {
    loadIssues();
  }, [loadIssues]);

  const openNewIssue = () => {
    setIssueTopic('');
    setIssueEditor({ open: true, issue: null });
  };
  const openEditIssue = (issue: IssueRowData) => {
    setIssueTopic(issue.topic ?? '');
    setIssueEditor({ open: true, issue });
  };

  const saveIssue = async (content: NewsletterContent) => {
    setIssueSaving(true);
    try {
      const body = { ...content, topic: issueTopic.trim() || null };
      const url = issueEditor.issue ? `${apiBase}/issues/${issueEditor.issue.id}` : `${apiBase}/issues`;
      const res = await fetch(url, { method: issueEditor.issue ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not save.');
      toast.success(issueEditor.issue ? 'Issue updated' : 'Issue added to the queue');
      setIssueEditor({ open: false, issue: null });
      await loadIssues();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not save.');
    } finally {
      setIssueSaving(false);
    }
  };

  const toggleIssueReady = async (issue: IssueRowData, ready: boolean) => {
    setBusyIssueId(issue.id);
    try {
      const res = await fetch(`${apiBase}/issues/${issue.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ isReady: ready }) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not update.');
      await loadIssues();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not update.');
    } finally {
      setBusyIssueId(null);
    }
  };

  const deleteIssue = async (issue: IssueRowData) => {
    if (!window.confirm(`Remove "${issue.content.subject || 'this issue'}" from the queue?`)) return;
    setBusyIssueId(issue.id);
    try {
      const res = await fetch(`${apiBase}/issues/${issue.id}`, { method: 'DELETE' });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not delete.');
      toast.success('Issue removed');
      await loadIssues();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not delete.');
    } finally {
      setBusyIssueId(null);
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id || !issues) return;
    const oldIndex = issues.findIndex((i) => i.id === active.id);
    const newIndex = issues.findIndex((i) => i.id === over.id);
    if (oldIndex < 0 || newIndex < 0) return;
    const reordered = arrayMove(issues, oldIndex, newIndex);
    setIssues(reordered);
    try {
      const res = await fetch(`${apiBase}/issues/reorder`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderedIds: reordered.map((i) => i.id) }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not save the new order.');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not save the new order.');
      await loadIssues();
    }
  };

  const readyCount = useMemo(() => issues?.filter((i) => i.isReady).length ?? 0, [issues]);

  return (
    <div>
      <PageHeader title="Newsletter" description="The 7-day welcome series, the ongoing content queue, subscribers and the sending automation." />

      <Tabs defaultValue="subscribers">
        <TabsList>
          <TabsTrigger value="subscribers">
            <Users className="size-3.5" /> Subscribers
          </TabsTrigger>
          <TabsTrigger value="welcome">
            <Mail className="size-3.5" /> Welcome series
          </TabsTrigger>
          <TabsTrigger value="queue">
            <Rss className="size-3.5" /> Content queue
          </TabsTrigger>
          <TabsTrigger value="automation">
            <Wand2 className="size-3.5" /> Automation
          </TabsTrigger>
        </TabsList>

        {/* ── Subscribers ─────────────────────────────────────────────── */}
        <TabsContent value="subscribers" className="mt-4 space-y-4">
          {subsError && !subs && <ErrorState message={subsError} onRetry={loadSubs} />}
          <Panel
            bodyClassName="p-0"
            title="Subscribers"
            description={subs ? `${subs.total} total` : undefined}
            actions={
              <div className="flex items-center gap-2">
                <Input
                  placeholder="Search email…"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  className="h-8 w-44"
                />
                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value as SubscriberStatus | '');
                    setPage(1);
                  }}
                  className={selectClassName('h-8')}
                >
                  <option value="">All statuses</option>
                  <option value="PENDING_CONFIRM">Awaiting confirmation</option>
                  <option value="ACTIVE">Active</option>
                  <option value="UNSUBSCRIBED">Unsubscribed</option>
                </select>
              </div>
            }
          >
            {!subs ? (
              <div className="h-40 animate-pulse bg-muted" />
            ) : subs.subscribers.length === 0 ? (
              <EmptyState icon={Users} title="No subscribers yet" description="They'll show up here once someone signs up on /newsletter." />
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[720px] text-sm">
                    <thead>
                      <tr className="border-b text-left text-[12px] text-muted-foreground">
                        <th scope="col" className="px-5 py-2.5 font-medium">Email</th>
                        <th scope="col" className="px-3 py-2.5 font-medium">Status</th>
                        <th scope="col" className="px-3 py-2.5 font-medium">Progress</th>
                        <th scope="col" className="px-3 py-2.5 font-medium">Source</th>
                        <th scope="col" className="px-5 py-2.5 font-medium">Since</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {subs.subscribers.map((s) => (
                        <tr key={s.id}>
                          <td className="px-5 py-3">
                            <p className="font-medium">{s.email}</p>
                            {s.name && <p className="text-xs text-muted-foreground">{s.name}</p>}
                          </td>
                          <td className="px-3 py-3">
                            <StatusPill tone={s.status === 'ACTIVE' ? 'good' : s.status === 'UNSUBSCRIBED' ? 'neutral' : 'warning'}>
                              {s.status === 'PENDING_CONFIRM' ? 'Awaiting confirm' : s.status === 'ACTIVE' ? 'Active' : 'Unsubscribed'}
                            </StatusPill>
                          </td>
                          <td className="px-3 py-3 text-[13px] text-muted-foreground">
                            {s.stage === 'WELCOME' ? `Welcome day ${s.welcomeDay}/7` : 'Ongoing cadence'}
                          </td>
                          <td className="px-3 py-3 text-[13px] text-muted-foreground">{s.source === 'BACKFILL' ? 'Backfilled' : 'Signup'}</td>
                          <td className="whitespace-nowrap px-5 py-3 text-[13px] text-muted-foreground">{formatDateTime(s.createdAt)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="flex items-center justify-between gap-3 border-t px-5 py-3 text-xs text-muted-foreground">
                  <span>
                    Page {subs.page} of {Math.max(1, Math.ceil(subs.total / subs.pageSize))}
                  </span>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" disabled={subs.page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
                      Previous
                    </Button>
                    <Button size="sm" variant="outline" disabled={subs.page * subs.pageSize >= subs.total} onClick={() => setPage((p) => p + 1)}>
                      Next
                    </Button>
                  </div>
                </div>
              </>
            )}
          </Panel>
        </TabsContent>

        {/* ── Welcome series ──────────────────────────────────────────── */}
        <TabsContent value="welcome" className="mt-4 space-y-4">
          {stepsError && !steps && <ErrorState message={stepsError} onRetry={loadSteps} />}
          <Panel title="7-day welcome series" description="Day 1 sends the moment someone confirms; days 2–7 follow one a day." bodyClassName="p-0">
            {!steps ? (
              <div className="h-40 animate-pulse bg-muted" />
            ) : (
              <ul className="divide-y">
                {steps.map((step) => (
                  <li key={step.day} className="flex items-center gap-3 px-5 py-3">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold">{step.day}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{step.content?.subject || `Day ${step.day} — no content yet`}</p>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {step.updatedAt ? `Edited ${formatDateTime(step.updatedAt)}${step.updatedByName ? ` by ${step.updatedByName}` : ''}` : 'Using the default copy'}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Switch checked={step.enabled} onCheckedChange={(v) => toggleStepEnabled(step.day, v)} aria-label={`Day ${step.day} enabled`} />
                        Enabled
                      </label>
                      <Button size="sm" variant="ghost" onClick={() => setEditingStep(step)} aria-label={`Edit day ${step.day}`}>
                        <Pencil className="size-3.5" />
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </TabsContent>

        {/* ── Content queue ───────────────────────────────────────────── */}
        <TabsContent value="queue" className="mt-4 space-y-4">
          {issuesError && !issues && <ErrorState message={issuesError} onRetry={loadIssues} />}
          <Panel
            title="Ongoing content queue"
            description={issues ? `${issues.length} queued · ${readyCount} ready to send` : undefined}
            actions={
              <Button size="sm" onClick={openNewIssue}>
                <Plus className="size-4" /> New issue
              </Button>
            }
            bodyClassName="p-0"
          >
            {!issues ? (
              <div className="h-40 animate-pulse bg-muted" />
            ) : issues.length === 0 ? (
              <EmptyState
                icon={Rss}
                title="The queue is empty"
                description="Add issues ahead of time — the sequencer sends the oldest ready one on each broadcast day."
                action={
                  <Button size="sm" onClick={openNewIssue}>
                    <Plus className="size-4" /> New issue
                  </Button>
                }
              />
            ) : (
              <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={issues.map((i) => i.id)} strategy={verticalListSortingStrategy}>
                  <ul className="divide-y">
                    {issues.map((issue) => (
                      <IssueRow
                        key={issue.id}
                        issue={issue}
                        busy={busyIssueId === issue.id}
                        onToggleReady={(ready) => toggleIssueReady(issue, ready)}
                        onEdit={() => openEditIssue(issue)}
                        onDelete={() => deleteIssue(issue)}
                      />
                    ))}
                  </ul>
                </SortableContext>
              </DndContext>
            )}
          </Panel>
        </TabsContent>

        {/* ── Automation ───────────────────────────────────────────────── */}
        <TabsContent value="automation" className="mt-4">
          <NewsletterAutomationPanel apiBase={apiBase} onChanged={loadIssues} />
        </TabsContent>
      </Tabs>

      {editingStep && (
        <ContentEditorDialog
          open={Boolean(editingStep)}
          onOpenChange={(open) => !open && setEditingStep(null)}
          title={`Welcome series — Day ${editingStep.day}`}
          description="Visible to every new subscriber on this day of their welcome series."
          initial={editingStep.content ?? EMPTY_CONTENT}
          saving={stepSaving}
          onSave={(content) => saveStep(editingStep.day, content)}
        />
      )}

      <ContentEditorDialog
        open={issueEditor.open}
        onOpenChange={(open) => !open && setIssueEditor({ open: false, issue: null })}
        title={issueEditor.issue ? 'Edit issue' : 'New issue'}
        description="Sent to every active, ongoing-cadence subscriber once it's marked ready and its turn comes up."
        initial={issueEditor.issue?.content ?? EMPTY_CONTENT}
        saving={issueSaving}
        onSave={saveIssue}
        headerExtra={
          <label className="block">
            <span className="mb-1 block text-xs text-muted-foreground">Internal label (not shown to subscribers)</span>
            <Input value={issueTopic} onChange={(e) => setIssueTopic(e.target.value)} maxLength={120} placeholder="e.g. Website trust checklist" />
          </label>
        }
      />
    </div>
  );
}
