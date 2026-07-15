/**
 * Centralized form submission handlers.
 * Every form in the site imports from here — no inline fetch calls in components.
 */

// Not a secret in practice: this module has no 'use server' directive and is
// imported by client components, so it ships in the browser bundle and the
// webhook call happens via client-side fetch — visible in the Network tab
// regardless. Must use NEXT_PUBLIC_ so Next.js actually inlines it client-side;
// a bare process.env.GHL_WEBHOOK_URL would be stripped and silently undefined here.
const GHL_WEBHOOK_URL =
  process.env.NEXT_PUBLIC_GHL_WEBHOOK_URL ||
  'https://services.leadconnectorhq.com/hooks/rx99tBGBqZ4vdz7759JW/webhook-trigger/02be28b2-2526-46fd-9d71-e1cbfd36f657';

// ─── Internal helpers ─────────────────────────────────────────────────────────

async function postJSON(url: string, body: Record<string, unknown>): Promise<void> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    throw new Error(`POST ${url} failed: ${res.status}`);
  }
}

async function postGHL(body: Record<string, unknown>): Promise<void> {
  await postJSON(GHL_WEBHOOK_URL, body);
}

// ─── Shared result type ───────────────────────────────────────────────────────

export interface FormResult {
  ok: boolean;
  error?: string;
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
  try {
    const payload = {
      name: data.name,
      email: data.email,
      phone: data.phone ?? '',
      company: data.business ?? '',
      serviceType: data.serviceType ?? 'General Inquiry',
      message: data.message ?? '',
      ...(data.selectedPackage ? { selectedPackage: data.selectedPackage } : {}),
      ...(data.selectedPrice   ? { selectedPrice:   data.selectedPrice   } : {}),
    };
    await Promise.allSettled([
      postJSON('/api/contact', payload),
      postGHL(payload),
    ]);
    return { ok: true };
  } catch (err) {
    console.error('[submitContactForm]', err);
    return { ok: false, error: 'Submission failed. Please try again.' };
  }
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
  try {
    const payload = {
      name: data.name,
      email: data.email,
      phone: data.phone ?? '',
      serviceType: data.serviceType ?? 'Appointment Booking',
      message: data.message ?? '',
      preferredDate: data.preferredDate ?? '',
      preferredTime: data.preferredTime ?? '',
    };
    await Promise.allSettled([
      postJSON('/api/appointments', payload),
      postGHL(payload),
    ]);
    return { ok: true };
  } catch (err) {
    console.error('[submitBookingForm]', err);
    return { ok: false, error: 'Booking failed. Please try again.' };
  }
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
  try {
    const payload = {
      name: data.name,
      email: data.email,
      phone: data.phone ?? '',
      company: data.company ?? '',
      serviceType: '30% OFF Modal Discount',
      message: 'Claiming 30% Off Promotion',
    };
    await Promise.allSettled([
      postJSON('/api/contact', payload),
      postGHL(payload),
    ]);
    return { ok: true };
  } catch (err) {
    console.error('[submitDiscountForm]', err);
    return { ok: false, error: 'Submission failed. Please try again.' };
  }
}

// ─── 4. Newsletter subscription ───────────────────────────────────────────────
// Used by: Footer.tsx, newsletter/page.tsx

export interface NewsletterPayload {
  email: string;
}

export async function submitNewsletterForm(data: NewsletterPayload): Promise<FormResult> {
  try {
    const payload = {
      email: data.email,
      serviceType: 'Newsletter Signup',
      message: 'Newsletter subscription request',
    };
    const results = await Promise.allSettled([
      postJSON('/api/newsletter', payload),
      postGHL(payload),
    ]);
    if (results.every((r) => r.status === 'rejected')) {
      throw new Error('Both newsletter delivery paths failed');
    }
    return { ok: true };
  } catch (err) {
    console.error('[submitNewsletterForm]', err);
    return { ok: false, error: 'Subscription failed. Please try again.' };
  }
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
}

export async function submitMockupForm(data: MockupFormPayload): Promise<FormResult> {
  try {
    const ghlPayload = {
      name: data.fullName,
      email: data.email,
      phone: data.phone ?? '',
      serviceType: 'Free Mockup Request',
      message: data.businessDescription ?? '',
    };
    await Promise.allSettled([
      postJSON('/api/mockup', { ...data, name: data.fullName, serviceType: 'Free Mockup Request' }),
      postGHL(ghlPayload),
    ]);
    return { ok: true };
  } catch (err) {
    console.error('[submitMockupForm]', err);
    return { ok: false, error: 'Submission failed. Please try again.' };
  }
}

// ─── 6. Career / Job application ─────────────────────────────────────────────
// Used by: careers/page.tsx

export interface CareerFormPayload {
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
  try {
    const payload = {
      fullName:     data.fullName,
      email:        data.email,
      phone:        data.phone        ?? '',
      portfolioUrl: data.portfolioUrl ?? '',
      linkedinUrl:  data.linkedinUrl  ?? '',
      experience:   data.experience   ?? '',
      education:    data.education    ?? '',
      skills:       data.skills       ?? '',
      coverLetter:  data.coverLetter  ?? '',
    };
    const ghlPayload = {
      name: data.fullName,
      email: data.email,
      phone: data.phone ?? '',
      serviceType: 'Career Application',
      message: data.coverLetter ?? '',
    };
    const results = await Promise.allSettled([
      postJSON('/api/careers/apply', payload),
      postGHL(ghlPayload),
    ]);
    if (results.every((r) => r.status === 'rejected')) {
      throw new Error('Both career application delivery paths failed');
    }
    return { ok: true };
  } catch (err) {
    console.error('[submitCareerForm]', err);
    return { ok: false, error: 'Application failed. Please try again.' };
  }
}
