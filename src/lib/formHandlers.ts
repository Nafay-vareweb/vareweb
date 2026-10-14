/**
 * Centralized form submission handlers.
 * Every form in the site imports from here — no inline fetch calls in components.
 *
 * Each of these just POSTs to our own /api/* route, which is the one place
 * that persists the submission, forwards it to GoHighLevel, and sends the
 * notification email server-side (see src/app/api/*\/route.ts,
 * src/lib/server/leads.ts and src/lib/server/ghl.ts).
 *
 * Every submission also carries Meta Conversions API match parameters
 * (event_id, fbp, fbc, event_source_url) so the GHL workflow's Facebook
 * Conversions API step can fire a properly-matched, deduped server-side
 * event — see generateEventId/getFbBrowserIds in @/lib/fbpixel.
 */

import { generateEventId, getFbBrowserIds } from '@/lib/fbpixel';
import { DISCOUNT_SERVICE_TYPE } from '@/lib/forms';

// ─── Internal helper ──────────────────────────────────────────────────────────

async function postJSON(url: string, body: Record<string, unknown>): Promise<FormResult> {
  const eventId = generateEventId();
  const { fbp, fbc } = getFbBrowserIds();
  const enrichedBody = {
    ...body,
    event_id: eventId,
    ...(fbp ? { fbp } : {}),
    ...(fbc ? { fbc } : {}),
    event_source_url: typeof window !== 'undefined' ? window.location.href : undefined,
  };

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(enrichedBody),
    });
    const data = (await res.json().catch(() => null)) as FormResult | null;
    if (!data) return { ok: false, error: 'Submission failed. Please try again.', eventId };
    return { ...data, eventId };
  } catch (err) {
    console.error(`[formHandlers] POST ${url} failed`, err);
    return { ok: false, error: 'Submission failed. Please try again.', eventId };
  }
}

// ─── Shared result type ───────────────────────────────────────────────────────

export interface FormResult {
  ok: boolean;
  error?: string;
  /** Shared with the Meta pixel event fired on success — see fbqTrack(name, params, eventId). */
  eventId?: string;
}

// ─── 1. Contact / Inquiry form ────────────────────────────────────────────────
// Used by: ContactSection.tsx, contact/page.tsx (inquiry tab)

export interface ContactFormPayload {
  name: string;
  email: string;
  phone?: string;
  /** Company / business name (ContactSection calls it "business") */
  business?: string;
  message?: string;
  serviceType?: string;
  /** Set when user arrives from /pricing */
  selectedPackage?: string;
  selectedPrice?: string;
}

export async function submitContactForm(data: ContactFormPayload): Promise<FormResult> {
  return postJSON('/api/contact', {
    name: data.name,
    email: data.email,
    phone: data.phone ?? '',
    company: data.business ?? '',
    serviceType: data.serviceType ?? 'General Inquiry',
    message: data.message ?? '',
    ...(data.selectedPackage ? { selectedPackage: data.selectedPackage } : {}),
    ...(data.selectedPrice ? { selectedPrice: data.selectedPrice } : {}),
  });
}

// ─── 2. Booking / Appointment form ───────────────────────────────────────────
// Used by: contact/page.tsx (booking tab)

export interface BookingFormPayload {
  name: string;
  email: string;
  phone?: string;
  serviceType?: string;
  message?: string;
  preferredDate?: string;
  preferredTime?: string;
}

export async function submitBookingForm(data: BookingFormPayload): Promise<FormResult> {
  return postJSON('/api/appointments', {
    name: data.name,
    email: data.email,
    phone: data.phone ?? '',
    serviceType: data.serviceType ?? 'Appointment Booking',
    message: data.message ?? '',
    preferredDate: data.preferredDate ?? '',
    preferredTime: data.preferredTime ?? '',
  });
}

// ─── 3. Discount modal form ───────────────────────────────────────────────────
// Used by: AnimatedDiscountModal.tsx

export interface DiscountFormPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
}

export async function submitDiscountForm(data: DiscountFormPayload): Promise<FormResult> {
  return postJSON('/api/contact', {
    name: data.name,
    email: data.email,
    phone: data.phone ?? '',
    company: data.company ?? '',
    // Also how the server picks this form's own confirmation email.
    serviceType: DISCOUNT_SERVICE_TYPE,
    message: 'Claiming 30% Off Promotion',
  });
}

// ─── 4. Newsletter subscription ───────────────────────────────────────────────
// Used by: Footer.tsx, newsletter/page.tsx

export interface NewsletterPayload {
  email: string;
}

export async function submitNewsletterForm(data: NewsletterPayload): Promise<FormResult> {
  return postJSON('/api/newsletter', {
    email: data.email,
    serviceType: 'Newsletter Signup',
    message: 'Newsletter subscription request',
  });
}

// ─── 5. Free mockup request ───────────────────────────────────────────────────
// Used by: mockup/page.tsx

export interface MockupFormPayload {
  fullName: string;
  email: string;
  phone?: string;
  businessDescription?: string;
  websitePurpose?: string[];
  existingWebsite?: string;
  targetAudience?: string;
  primaryAction?: string[];
  pagesNeeded?: string[];
  contentReady?: string;
  brandGuide?: string;
  referenceWebsites?: string;
  designStyle?: string;
  graphicsNeeded?: string;
  socialMedia?: string;
  additionalInfo?: string;
  howFoundUs?: string;
}

export async function submitMockupForm(data: MockupFormPayload): Promise<FormResult> {
  return postJSON('/api/mockup', { ...data, name: data.fullName, serviceType: 'Free Mockup Request' });
}

// ─── 6. Career / Job application ─────────────────────────────────────────────
// Used by: careers/page.tsx

export interface CareerFormPayload {
  /** The job opening applied for (title — department). */
  position?: string;
  fullName: string;
  email: string;
  phone?: string;
  portfolioUrl?: string;
  linkedinUrl?: string;
  experience?: string;
  education?: string;
  skills?: string;
  coverLetter?: string;
}

export async function submitCareerForm(data: CareerFormPayload): Promise<FormResult> {
  return postJSON('/api/careers/apply', {
    position: data.position ?? '',
    fullName: data.fullName,
    email: data.email,
    phone: data.phone ?? '',
    portfolioUrl: data.portfolioUrl ?? '',
    linkedinUrl: data.linkedinUrl ?? '',
    experience: data.experience ?? '',
    education: data.education ?? '',
    skills: data.skills ?? '',
    coverLetter: data.coverLetter ?? '',
  });
}
