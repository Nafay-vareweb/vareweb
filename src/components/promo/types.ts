import type { PromoBannerThemeId } from '@/lib/promoBannerThemes';
import type { CampaignStatus } from '@/lib/promo/selection';

export interface PromoBannerRow {
  id: string;
  theme: PromoBannerThemeId;
  title: string;
  message: string;
  emoji: string;
  colorFrom: string;
  colorTo: string;
  ctaText: string | null;
  ctaLink: string | null;
  isActive: boolean;
  startDate: string | null;
  endDate: string | null;
  priority: number;
  createdByName: string;
  createdAt: string;
  updatedAt: string;
  source: 'MANUAL' | 'AUTO' | string;
  eventKey: string | null;
  eventYear: number | null;
  eventDate: string | null;
  customizedAt: string | null;
  status: CampaignStatus;
}

export interface RemovedCampaign {
  id: string;
  title: string;
  emoji: string;
  eventKey: string | null;
  eventYear: number | null;
  startDate: string | null;
  endDate: string | null;
}

export interface BannerListResponse {
  banners: PromoBannerRow[];
  removed: RemovedCampaign[];
  liveId: string | null;
  settings: { overlapStrategy: 'NEAREST_EVENT' | 'PRIORITY'; manualOverridesAuto: boolean };
}

export interface AutomationEvent {
  key: string;
  name: string;
  theme: PromoBannerThemeId;
  kind: 'fixed' | 'floating' | 'season';
  rule: string;
  enabled: boolean;
  defaultEnabled: boolean;
  leadDays: number;
  leadDaysOverride: number | null;
  priority: number;
  copy: { title: string; message: string; ctaText: string; ctaLink: string };
  next: { eventYear: number; eventDate: string; start: string; end: string } | null;
}

export interface AutomationSettings {
  enabled: boolean;
  leadDays: number;
  timeZone: string;
  overlapStrategy: 'NEAREST_EVENT' | 'PRIORITY';
  manualOverridesAuto: boolean;
  events: Record<string, { enabled?: boolean; leadDays?: number | null; priority?: number }>;
}

export interface AutomationOverview {
  settings: AutomationSettings;
  events: AutomationEvent[];
  pending: Array<{ eventKey: string; eventYear: number; start: string; end: string }>;
  runs: Array<{
    id: string;
    trigger: string;
    status: string;
    startedAt: string;
    finishedAt: string | null;
    error: string | null;
    detail: { created?: unknown[]; retimed?: unknown[]; errors?: Array<{ eventKey: string; eventYear: number; error: string }> } | null;
  }>;
}
