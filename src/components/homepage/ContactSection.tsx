'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, MessageSquare, Mail, Phone, MapPin } from 'lucide-react';
import Magnetic from './Magnetic';
import { submitContactForm } from '@/lib/formHandlers';
import { useEmailField, useNameField, usePhoneField } from '@/hooks/useContactFields';
import { FieldMessage } from '@/components/forms/FieldMessage';
gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const [form, setForm] = useState({ name: '', email: '', business: '', phone: '', message: '' });
  const [focused, setFocused] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Name, email and phone are all mandatory; email and phone must also be real.
  const nameField = useNameField(form.name, (name) => setForm((f) => ({ ...f, name })));
  const emailField = useEmailField(form.email, (email) => setForm((f) => ({ ...f, email })), { required: true });
  const phoneField = usePhoneField(form.phone, (phone) => setForm((f) => ({ ...f, phone })), { required: true });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-form', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.contact-form', start: 'top 85%', once: true } });
    }, ref.current!);
    return () => ctx.revert();
  }, []);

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
  ];

  return (
    <section ref={ref} id="contact" className="py-18 sm:py-20 bg-white dark:bg-[#0a0612] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 w-[800px] h-[800px] -translate-x-1/2 bg-[#633585]/8 rounded-full blur-[200px]" />
      </div>
      <div className="max-w-7xl mx-auto px-1 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start mb-12">
          <div className="text-left lg:pr-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black dark:text-white mb-6">
              Let&apos;s Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#633585]">Amazing</span>
              </h2>
            <p className=''>
              Tell us where your business is today and where you want it to go. We'll reply within one business day with honest next steps, no pressure and no scripted pitch. (Our own follow up is automated too, so you won't wait long.)
            </p>

            <div className="mt-6">
              <div className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/[0.08] rounded-2xl p-4 shadow-sm dark:shadow-none">
                <div className="flex items-start gap-4">
                  <div className="flex-none w-12 h-12 rounded-lg bg-gradient-to-br from-[#EC008C]/30 to-[#633585]/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-black dark:text-white/80" />
                  </div>
                  <div>
                    <div className="text-sm text-black/80 dark:text-white/50 uppercase tracking-wide">Email</div>
                    <a href="mailto:contact@Vareweb.com" className="font-semibold text-black dark:text-white/80">contact@Vareweb.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-4 mt-4">
                  <div className="flex-none w-12 h-12 rounded-lg bg-gradient-to-br from-[#EC008C]/30 to-[#633585]/20 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-black dark:text-white/80" />
                  </div>
                  <div>
                    <div className="text-sm text-black/80 dark:text-white/50 uppercase tracking-wide">Phone</div>
                    <a href="tel:+14694666031" className="font-semibold text-black dark:text-white/80 block">+1 (469) 466-6031</a>
                    <a href="tel:+14422336044" className="font-semibold text-black dark:text-white/80 block">+1 (442) 233-6044</a>
                  </div>
                </div>

                <div className="flex items-start gap-4 mt-4">
                  <div className="flex-none w-12 h-12 rounded-lg bg-gradient-to-br from-[#EC008C]/30 to-[#633585]/20 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-black dark:text-white/80" />
                  </div>
                  <div>
                    <div className="text-sm text-black/80 dark:text-white/50 uppercase tracking-wide">Address</div>
                    <a href="https://www.google.com/maps/search/?api=1&query=5400+Preston+Oaks+Rd%2C+Dallas%2C+TX+75254" target="_blank" rel="noreferrer" className="font-semibold text-black dark:text-white/80">5400 Preston Oaks Rd, Dallas, TX 75254, United States</a>
                  </div>
                </div>

                <p className="text-black/90 dark:text-white/50 mt-4">Prefer a quick chat? Use WhatsApp or send a message via the form.</p>
              </div>
            </div>
          </div>

          <div className="contact-form relative p-4 sm:p-8 rounded-3xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/[0.08] backdrop-blur-md" style={{ boxShadow: '0 30px 80px rgba(0,0,0,0.06), 0 0 60px rgba(236,0,140,0.05)' }}>
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#EC008C]/[0.02] to-[#633585]/[0.02] pointer-events-none" />

            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-green-400/20 border border-green-400/30 flex items-center justify-center mx-auto mb-4">
                  <Send className="w-7 h-7 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-black dark:text-white mb-2">Message Sent!</h3>
                <p className="text-black/80 dark:text-white/50">We&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative z-10 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {fields.map(f => {
                    // Name, email and phone are validated and required (see useContactFields); the rest are plain text.
                    const bound = f.key === 'name' ? nameField : f.key === 'email' ? emailField : f.key === 'phone' ? phoneField : null;
                    return (
                      <div key={f.key} className="relative">
                        <label className={`absolute left-4 transition-all duration-300 pointer-events-none ${focused === f.key || (form as any)[f.key] ? 'top-2 text-[10px] text-[#EC008C] font-bold uppercase tracking-widest' : 'top-4 text-sm text-black/80 dark:text-white/50'}`}>
                          {f.label}
                        </label>
                        <input
                          {...(bound
                            ? bound.inputProps
                            : { type: f.type, value: (form as any)[f.key], onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [f.key]: e.target.value }) })}
                          onFocus={() => setFocused(f.key)}
                          onBlur={() => {
                            bound?.inputProps.onBlur();
                            setFocused('');
                          }}
                          className="w-full pt-7 pb-3 px-4 rounded-xl bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] text-black dark:text-white text-sm focus:border-[#EC008C]/40 focus:bg-white dark:focus:bg-white/[0.06] focus:shadow-[0_0_20px_rgba(236,0,140,0.1)] aria-invalid:border-red-500 outline-none transition-all duration-300"
                        />
                        {bound && <FieldMessage field={bound} />}
                      </div>
                    );
                  })}
                </div>

                <div className="relative">
                  <label className={`absolute left-4 transition-all duration-300 pointer-events-none ${focused === 'message' || form.message ? 'top-2 text-[10px] text-[#EC008C] font-bold uppercase tracking-widest' : 'top-4 text-sm text-black/80 dark:text-white/50'}`}>Message</label>
                  <textarea
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused('')}
                    rows={4}
                    className="w-full pt-7 pb-3 px-4 rounded-xl bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] text-black dark:text-white text-sm focus:border-[#EC008C]/40 focus:bg-white dark:focus:bg-white/[0.06] focus:shadow-[0_0_20px_rgba(236,0,140,0.1)] outline-none transition-all duration-300 resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>
                )}

                <div className="flex flex-col sm:flex-row gap-4">

                    <button type="submit" disabled={loading} className="flex-1 inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white rounded-xl hover:shadow-2xl hover:shadow-[#EC008C]/25 transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50" style={{ background: 'linear-gradient(135deg, #EC008C, #633585)' }}>
                      {loading ? 'Sending...' : 'Send Message'} <Send className="ml-2 w-4 h-4" />
                    </button>
                 
                    <a href="https://wa.me/14694224293" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-6 py-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 font-semibold hover:bg-green-500/20 transition-all duration-300">
                      <MessageSquare className="w-4 h-4 mr-2" /> WhatsApp
                    </a>
                
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
