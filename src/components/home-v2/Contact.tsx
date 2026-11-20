'use client';

import { useState } from 'react';
import { Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react';
import { submitContactForm } from '@/lib/formHandlers';
import { useEmailField, useNameField, usePhoneField } from '@/hooks/useContactFields';
import { FieldMessage } from '@/components/forms/FieldMessage';
import { Reveal } from './primitives';

// Same form, fields, validation and submit handler as the current Contact section.
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', business: '', phone: '', message: '' });
  const [focused, setFocused] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const nameField = useNameField(form.name, (name) => setForm((f) => ({ ...f, name })));
  const emailField = useEmailField(form.email, (email) => setForm((f) => ({ ...f, email })), { required: true });
  const phoneField = usePhoneField(form.phone, (phone) => setForm((f) => ({ ...f, phone })), { required: true });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const result = await submitContactForm({
      name: form.name,
      email: form.email,
      phone: form.phone,
      business: form.business,
      message: form.message,
    });
    if (result.ok) {
      setSubmitted(true);
      setForm({ name: '', email: '', business: '', phone: '', message: '' });
    } else {
      setError(result.error ?? 'Something went wrong. Please try again.');
    }
    setLoading(false);
  };

  const fields = [
    { key: 'name', label: 'Full Name *', type: 'text' },
    { key: 'email', label: 'Email Address *', type: 'email' },
    { key: 'phone', label: 'Phone Number *', type: 'tel' },
    { key: 'business', label: 'Company', type: 'text' },
  ] as const;

  return (
    <section id="contact" className="hv-section">
      <div className="hv-container">
        <Reveal>
          <div className="hv-contact-shell grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
            {/* Left: the night panel */}
            <div className="hv-night relative overflow-hidden p-7 sm:p-10 lg:p-14">
              <div className="hv-grid-bg" aria-hidden />
              <div className="pointer-events-none absolute -bottom-40 -left-24 h-[420px] w-[420px] rounded-full bg-[#EC008C]/25 blur-[90px]" aria-hidden />
              <div className="relative">
                <h2 className="hv-display text-[clamp(2.5rem,5vw,4.4rem)]">
                  Let&apos;s Build Something <span className="hv-serif hv-grad-text">Amazing</span>
                </h2>
                <p className="mt-7 max-w-md text-[16px] leading-[1.8] text-white/70">
                  Tell us where your business is today and where you want it to go. We&apos;ll reply within one business
                  day with honest next steps, no pressure and no scripted pitch. (Our own follow up is automated too, so
                  you won&apos;t wait long.)
                </p>

                <dl className="mt-12 space-y-7">
                  <div className="flex gap-4">
                    <Mail className="mt-1 h-5 w-5 flex-none text-[#ff5cbf]" aria-hidden />
                    <div>
                      <dt className="hv-mono mb-1.5 text-[10px] text-white/45">Email</dt>
                      <dd>
                        <a href="mailto:contact@Vareweb.com" className="hv-contact-link text-[clamp(1.1rem,1.6vw,1.35rem)] font-semibold">
                          contact@Vareweb.com
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Phone className="mt-1 h-5 w-5 flex-none text-[#ff5cbf]" aria-hidden />
                    <div>
                      <dt className="hv-mono mb-1.5 text-[10px] text-white/45">Phone</dt>
                      <dd>
                        <a href="tel:+14694666031" className="hv-contact-link text-[clamp(1.1rem,1.6vw,1.35rem)] font-semibold">
                          +1 (469) 466-6031
                        </a>
                        <a href="tel:+14422336044" className="hv-contact-link text-[clamp(1.1rem,1.6vw,1.35rem)] font-semibold">
                          +1 (442) 233-6044
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <MapPin className="mt-1 h-5 w-5 flex-none text-[#ff5cbf]" aria-hidden />
                    <div>
                      <dt className="hv-mono mb-1.5 text-[10px] text-white/45">Address</dt>
                      <dd>
                        <a
                          href="https://www.google.com/maps/search/?api=1&query=5400+Preston+Oaks+Rd%2C+Dallas%2C+TX+75254"
                          target="_blank"
                          rel="noreferrer"
                          className="hv-contact-link max-w-sm text-[16px] font-semibold leading-snug"
                        >
                          5400 Preston Oaks Rd, Dallas, TX 75254, United States
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>

                <p className="mt-12 border-t border-white/10 pt-6 text-[14px] text-white/55">
                  Prefer a quick chat? Use WhatsApp or send a message via the form.
                </p>
              </div>
            </div>

            {/* Right: the form */}
            <div className="relative flex flex-col justify-center bg-[var(--hv-surface)] p-7 sm:p-10 lg:p-14 dark:bg-[#120a1f]">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="mb-5 grid h-16 w-16 place-items-center rounded-full border border-green-400/30 bg-green-400/15">
                    <Send className="h-7 w-7 text-green-500" />
                  </div>
                  <h3 className="hv-display mb-2 text-[32px]">Message Sent!</h3>
                  <p className="hv-ink-2">We&apos;ll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                  <div className="grid gap-7 sm:grid-cols-2 sm:gap-x-8">
                    {fields.map((f) => {
                      const bound = f.key === 'name' ? nameField : f.key === 'email' ? emailField : f.key === 'phone' ? phoneField : null;
                      const value = form[f.key];
                      return (
                        <div key={f.key}>
                          <div className={`hv-field ${focused === f.key || value ? 'is-up' : ''}`}>
                            <label htmlFor={`hv-${f.key}`}>{f.label}</label>
                            <input
                              id={`hv-${f.key}`}
                              {...(bound
                                ? bound.inputProps
                                : {
                                    type: f.type,
                                    value,
                                    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [f.key]: e.target.value }),
                                  })}
                              onFocus={() => setFocused(f.key)}
                              onBlur={() => {
                                bound?.inputProps.onBlur();
                                setFocused('');
                              }}
                            />
                          </div>
                          {bound && <FieldMessage field={bound} />}
                        </div>
                      );
                    })}
                  </div>

                  <div className={`hv-field ${focused === 'message' || form.message ? 'is-up' : ''}`}>
                    <label htmlFor="hv-message">Message</label>
                    <textarea
                      id="hv-message"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused('')}
                      rows={5}
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                      {error}
                    </p>
                  )}

                  <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                    <button type="submit" disabled={loading} className="hv-btn flex-1 justify-between disabled:opacity-50">
                      {loading ? 'Sending...' : 'Send Message'}
                      <span className="hv-btn-orb">
                        <Send className="h-4 w-4" />
                      </span>
                    </button>
                    <a
                      href="https://wa.me/14694224293"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-6 py-4 font-semibold text-green-600 transition-colors hover:bg-green-500/20 dark:text-green-400"
                    >
                      <MessageSquare className="h-4 w-4" /> WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
