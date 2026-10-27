// Shared shapes for the Newsletter admin/portal UI — mirrors what
// src/lib/server/newsletter/handlers.ts returns.

export interface NewsletterContent {
  subject: string;
  preheader: string;
  heading: string;
  body: string;
  ctaLabel: string;
  ctaUrl: string;
}

export const EMPTY_CONTENT: NewsletterContent = { subject: '', preheader: '', heading: '', body: '', ctaLabel: '', ctaUrl: '' };

export interface StepRow {
  day: number;
  enabled: boolean;
  content: NewsletterContent | null;
  updatedByName: string | null;
  updatedAt: string | null;
}

export interface IssueRow {
  id: string;
  order: number;
  topic: string | null;
  isReady: boolean;
  content: NewsletterContent;
  createdByName: string;
  sentAt: string | null;
  recipientCount: number | null;
  createdAt: string;
  updatedAt: string;
}

export type SubscriberStatus = 'PENDING_CONFIRM' | 'ACTIVE' | 'UNSUBSCRIBED';
export type SubscriberStage = 'WELCOME' | 'ONGOING';

export interface SubscriberRow {
  id: string;
  email: string;
  name: string | null;
  status: SubscriberStatus;
  stage: SubscriberStage;
  welcomeDay: number;
  confirmedAt: string | null;
  unsubscribedAt: string | null;
  source: string;
  createdAt: string;
}

export interface SubscriberList {
  subscribers: SubscriberRow[];
  total: number;
  page: number;
  pageSize: number;
  counts: Record<string, number>;
}

export interface NewsletterAutomationSettings {
  enabled: boolean;
  timeZone: string;
  sendHour: number;
  broadcastDays: number[];
}

export interface JobRunRow {
  id: string;
  trigger: string;
  status: string;
  startedAt: string;
  finishedAt: string | null;
  error: string | null;
  detail: { welcome?: { advanced: number; queued: number; skipped: number; errors: number }; broadcast?: { fired: boolean; recipientsQueued: number; skippedReason: string | null } } | null;
}

export interface AutomationOverview {
  settings: NewsletterAutomationSettings;
  subscribersByStatus: Record<string, number>;
  readyQueueDepth: number;
  nextIssue: { id: string; topic: string | null; subject: string } | null;
  runs: JobRunRow[];
}
