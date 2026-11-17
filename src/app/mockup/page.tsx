import Script from "next/script";

export default function MockupDesignPage() {
  return (
    <section
      id="mockup"
      className="min-h-screen bg-white dark:bg-[#0a0612] relative overflow-hidden py-20"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 w-[800px] h-[800px] -translate-x-1/2 bg-[#633585]/8 rounded-full blur-[200px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#EC008C] to-transparent mx-auto mb-6" />
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-black dark:text-white mb-4">
            Let&apos;s Create Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#633585]">
              Perfect Design
            </span>
          </h1>
          <p className="text-lg text-black/80 dark:text-white/50 max-w-2xl mx-auto">
            Tell us about your vision. Answer a few questions and we&apos;ll
            craft the perfect mockup design tailored to your needs.
          </p>
        </div>

        {/* Form Section */}
        <div className="rounded-3xl border border-gray-200 dark:border-white/[0.08] bg-white overflow-hidden shadow-lg">
          <iframe
            suppressHydrationWarning
            src="https://link.vareweb.com/widget/form/SlyatIWFaijMdq1jgImi"
            style={{
              width: "100%",
              height: "100%",
              border: "none",
              borderRadius: "3px",
            }}
            id="inline-SlyatIWFaijMdq1jgImi"
            data-layout="{'id':'INLINE'}"
            data-trigger-type="alwaysShow"
            data-trigger-value=""
            data-activation-type="alwaysActivated"
            data-activation-value=""
            data-deactivation-type="neverDeactivate"
            data-deactivation-value=""
            data-form-name="Vareweb Website Requirement Form"
            data-height="2546"
            data-layout-iframe-id="inline-SlyatIWFaijMdq1jgImi"
            data-form-id="SlyatIWFaijMdq1jgImi"
            data-cookie-consent="true"
            data-cookie-consent-provider="auto"
            title="Vareweb Website Requirement Form"
          />
        </div>
        {/* next/script (not a raw <script>) so the embed loads after hydration. It rewrites the iframe's attributes, and doing that before hydration causes a mismatch. */}
        <Script
          src="https://link.vareweb.com/js/form_embed.js"
          strategy="lazyOnload"
        />
      </div>
    </section>
  );
}

/*
 * PREVIOUS CUSTOM MOCKUP FORM (disabled)
 * Replaced by the embedded Vareweb Website Requirement Form above.
 * To restore it: delete the component above, then uncomment everything below.
 * (Line comments are used on purpose: the old code contains its own block comments.)
 */

// 'use client';
// import { useEffect, useRef, useState } from 'react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { Send, ChevronDown } from 'lucide-react';
// import { submitMockupForm } from '@/lib/formHandlers';
// import { fbqTrack } from '@/lib/fbpixel';
// import { useEmailField, useNameField, usePhoneField } from '@/hooks/useContactFields';
// import { FieldMessage } from '@/components/forms/FieldMessage';
// gsap.registerPlugin(ScrollTrigger);
//
// export default function MockupDesignPage() {
//   const ref = useRef<HTMLElement>(null);
//   const [formData, setFormData] = useState({
//     businessDescription: '',
//     websitePurpose: [] as string[],
//     existingWebsite: '',
//     targetAudience: '',
//     primaryAction: [] as string[],
//     pagesNeeded: [] as string[],
//     contentReady: '',
//     brandGuide: '',
//     referenceWebsites: '',
//     designStyle: '',
//     graphicsNeeded: '',
//     socialMedia: '',
//     additionalInfo: '',
//     howFoundUs: '',
//     fullName: '',
//     email: '',
//     phone: '',
//   });
//
//   const [focused, setFocused] = useState('');
//   const [submitted, setSubmitted] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//
//   // Name, email and phone are all required: the mockup is delivered by email and we call to discuss it.
//   const nameField = useNameField(formData.fullName, (fullName) => setFormData((f) => ({ ...f, fullName })));
//   const emailField = useEmailField(formData.email, (email) => setFormData((f) => ({ ...f, email })), { required: true });
//   const phoneField = usePhoneField(formData.phone, (phone) => setFormData((f) => ({ ...f, phone })), { required: true });
//
//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       gsap.fromTo('.mockup-form', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.mockup-form', start: 'top 85%', once: true } });
//     }, ref.current!);
//     return () => ctx.revert();
//   }, []);
//
//   const handleCheckboxChange = (field: string, value: string) => {
//     setFormData(prev => ({
//       ...prev,
//       [field]: (prev as any)[field].includes(value)
//         ? (prev as any)[field].filter((v: string) => v !== value)
//         : [...(prev as any)[field], value]
//     }));
//   };
//
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError(null);
//     setLoading(true);
//     const result = await submitMockupForm(formData);
//     if (!result.ok) {
//       setError(result.error ?? 'Something went wrong. Please try again.');
//     } else {
//       setSubmitted(true);
//       fbqTrack('Lead', { content_name: 'Free Mockup Request' }, result.eventId);
//       setFormData({
//         businessDescription: '',
//         websitePurpose: [],
//         existingWebsite: '',
//         targetAudience: '',
//         primaryAction: [],
//         pagesNeeded: [],
//         contentReady: '',
//         brandGuide: '',
//         referenceWebsites: '',
//         designStyle: '',
//         graphicsNeeded: '',
//         socialMedia: '',
//         additionalInfo: '',
//         howFoundUs: '',
//         fullName: '',
//         email: '',
//         phone: '',
//       });
//     }
//     setLoading(false);
//   };
//
//   return (
//     <section ref={ref} id="mockup" className="min-h-screen bg-white dark:bg-[#0a0612] relative overflow-hidden py-20">
//       <div className="absolute inset-0 pointer-events-none">
//         <div className="absolute top-0 left-1/2 w-[800px] h-[800px] -translate-x-1/2 bg-[#633585]/8 rounded-full blur-[200px]" />
//       </div>
//
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         {/* Hero Section */}
//         <div className="text-center mb-16">
//           <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#EC008C] to-transparent mx-auto mb-6" />
//           <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-black dark:text-white mb-4">
//             Let's Create Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#633585]">Perfect Design</span>
//           </h1>
//           <p className="text-lg text-black/80 dark:text-white/50 max-w-2xl mx-auto">
//             Tell us about your vision. Answer a few questions and we'll craft the perfect mockup design tailored to your needs.
//           </p>
//         </div>
//
//         {/* Form Section */}
//         {submitted ? (
//           <div className="mockup-form relative p-10 rounded-3xl bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] backdrop-blur-md text-center" style={{ boxShadow: '0 30px 80px rgba(0,0,0,0.3), 0 0 60px rgba(236,0,140,0.05)' }}>
//             <div className="w-16 h-16 rounded-full bg-green-400/20 border border-green-400/30 flex items-center justify-center mx-auto mb-4">
//               <Send className="w-7 h-7 text-green-400" />
//             </div>
//             <h3 className="text-2xl font-bold text-black dark:text-white mb-2">Mockup Request Submitted!</h3>
//             <p className="text-black/80 dark:text-white/50">We'll review your details and send you a custom mockup design within 48 hours.</p>
//           </div>
//         ) : (
//           <form onSubmit={handleSubmit} className="mockup-form space-y-8">
//             {/* Business Description */}
//             <div className="bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] rounded-2xl p-6">
//               <label className="block text-black dark:text-white font-semibold mb-2">Please describe your business in 2–3 sentences. *</label>
//               <textarea
//                 value={formData.businessDescription}
//                 onChange={e => setFormData({ ...formData, businessDescription: e.target.value })}
//                 onFocus={() => setFocused('businessDescription')}
//                 onBlur={() => setFocused('')}
//                 rows={4}
//                 className="w-full p-4 rounded-xl bg-white dark:bg-white/5 border border-gray-300 dark:border-white/[0.08] text-black dark:text-white text-sm focus:border-[#EC008C]/40 focus:bg-white focus:shadow-[0_0_20px_rgba(236,0,140,0.1)] outline-none transition-all duration-300 resize-none placeholder-gray-400 dark:placeholder-white/30"
//                 placeholder="Describe your business..."
//                 required
//               />
//             </div>
//
//             {/* Website Purpose */}
//             <div className="bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] rounded-2xl p-6">
//               <label className="block text-black dark:text-white font-semibold mb-4">What is the main purpose of your website? *</label>
//               <div className="space-y-3">
//                 {['Brand Presence', 'Showcase Services / Portfolio', 'Generate Leads / Customer Inquiries', 'Provide Information / Resources', 'Sell Service / Products', 'Other'].map(option => (
//                   <label key={option} className="flex items-center gap-3 cursor-pointer">
//                     <input type="checkbox" checked={formData.websitePurpose.includes(option)} onChange={() => handleCheckboxChange('websitePurpose', option)} className="w-4 h-4 rounded accent-[#EC008C]" />
//                     <span className="text-black dark:text-white/80">{option}</span>
//                   </label>
//                 ))}
//               </div>
//             </div>
//
//             {/* Existing Website */}
//             <div className="bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] rounded-2xl p-6">
//               <label className="block text-black dark:text-white font-semibold mb-2">Do you have any existing website? If Yes, Please share the link</label>
//               <input type="url" value={formData.existingWebsite} onChange={e => setFormData({ ...formData, existingWebsite: e.target.value })} className="w-full p-4 rounded-xl bg-white dark:bg-white/5 border border-gray-300 dark:border-white/[0.08] text-black dark:text-white text-sm focus:border-[#EC008C]/40 focus:bg-white focus:shadow-[0_0_20px_rgba(236,0,140,0.1)] outline-none transition-all duration-300 placeholder-gray-400 dark:placeholder-white/30" placeholder="https://example.com" />
//             </div>
//
//             {/* Target Audience */}
//             <div className="bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] rounded-2xl p-6">
//               <label className="block text-black dark:text-white font-semibold mb-2">Who is your target audience? *</label>
//               <input type="text" value={formData.targetAudience} onChange={e => setFormData({ ...formData, targetAudience: e.target.value })} className="w-full p-4 rounded-xl bg-white dark:bg-white/5 border border-gray-300 dark:border-white/[0.08] text-black dark:text-white text-sm focus:border-[#EC008C]/40 focus:bg-white focus:shadow-[0_0_20px_rgba(236,0,140,0.1)] outline-none transition-all duration-300 placeholder-gray-400 dark:placeholder-white/30" placeholder="Enter your target audience..." required />
//             </div>
//
//             {/* Primary Action */}
//             <div className="bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] rounded-2xl p-6">
//               <label className="block text-black dark:text-white font-semibold mb-4">What is the primary action you want visitors to take on your website? *</label>
//               <div className="space-y-3">
//                 {['Contact you', 'Book an Appointment / Reservation', 'Sign up for Newsletter', 'Download Brochure / File', 'Other'].map(option => (
//                   <label key={option} className="flex items-center gap-3 cursor-pointer">
//                     <input type="checkbox" checked={formData.primaryAction.includes(option)} onChange={() => handleCheckboxChange('primaryAction', option)} className="w-4 h-4 rounded accent-[#EC008C]" />
//                     <span className="text-black dark:text-white/80">{option}</span>
//                   </label>
//                 ))}
//               </div>
//             </div>
//
//             {/* Pages Needed */}
//             <div className="bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] rounded-2xl p-6">
//               <label className="block text-black dark:text-white font-semibold mb-4">Which pages do you need on your website?</label>
//               <div className="space-y-3">
//                 {['Home', 'About Us', 'Services / Offerings', 'Products', 'Portfolio / Case Studies', 'FAQs', 'Contact', 'Other'].map(option => (
//                   <label key={option} className="flex items-center gap-3 cursor-pointer">
//                     <input type="checkbox" checked={formData.pagesNeeded.includes(option)} onChange={() => handleCheckboxChange('pagesNeeded', option)} className="w-4 h-4 rounded accent-[#EC008C]" />
//                     <span className="text-black dark:text-white/80">{option}</span>
//                   </label>
//                 ))}
//               </div>
//             </div>
//
//             {/* Content Ready */}
//             <div className="bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] rounded-2xl p-6">
//               <label className="block text-black dark:text-white font-semibold mb-4">Do you already have content (text, images, videos) ready? *</label>
//               <div className="space-y-3">
//                 {['Yes, all content is ready', 'Some content is ready, need help completing', 'No, I need help with all content', 'Other'].map(option => (
//                   <label key={option} className="flex items-center gap-3 cursor-pointer">
//                     <input type="radio" name="contentReady" value={option} checked={formData.contentReady === option} onChange={e => setFormData({ ...formData, contentReady: e.target.value })} className="w-4 h-4 accent-[#EC008C]" />
//                     <span className="text-black dark:text-white/80">{option}</span>
//                   </label>
//                 ))}
//               </div>
//             </div>
//
//             {/* Brand Guide */}
//             <div className="bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] rounded-2xl p-6">
//               <label className="block text-black dark:text-white font-semibold mb-2">Do you have a brand style guide or any specific design preferences (colors, fonts, etc.)? If yes please mention *</label>
//               <textarea value={formData.brandGuide} onChange={e => setFormData({ ...formData, brandGuide: e.target.value })} rows={3} className="w-full p-4 rounded-xl bg-white dark:bg-white/5 border border-gray-300 dark:border-white/[0.08] text-black dark:text-white text-sm focus:border-[#EC008C]/40 focus:bg-white focus:shadow-[0_0_20px_rgba(236,0,140,0.1)] outline-none transition-all duration-300 resize-none placeholder-gray-400 dark:placeholder-white/30" placeholder="Describe your brand preferences..." />
//             </div>
//
//             {/* Reference Websites */}
//             <div className="bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] rounded-2xl p-6">
//               <label className="block text-black dark:text-white font-semibold mb-2">Please share websites you like (style inspiration or competitors). *</label>
//               <textarea value={formData.referenceWebsites} onChange={e => setFormData({ ...formData, referenceWebsites: e.target.value })} rows={3} className="w-full p-4 rounded-xl bg-white dark:bg-white/5 border border-gray-300 dark:border-white/[0.08] text-black dark:text-white text-sm focus:border-[#EC008C]/40 focus:bg-white focus:shadow-[0_0_20px_rgba(236,0,140,0.1)] outline-none transition-all duration-300 resize-none placeholder-gray-400 dark:placeholder-white/30" placeholder="Share reference URLs or competitor sites..." />
//             </div>
//
//             {/* Design Style */}
//             <div className="bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] rounded-2xl p-6">
//               <label className="block text-black dark:text-white font-semibold mb-4">What design style do you prefer? *</label>
//               <div className="space-y-3">
//                 {['Modern', 'Minimal', 'Professional / Corporate', 'Creative / Bold', 'Other'].map(option => (
//                   <label key={option} className="flex items-center gap-3 cursor-pointer">
//                     <input type="radio" name="designStyle" value={option} checked={formData.designStyle === option} onChange={e => setFormData({ ...formData, designStyle: e.target.value })} className="w-4 h-4 accent-[#EC008C]" />
//                     <span className="text-black dark:text-white/80">{option}</span>
//                   </label>
//                 ))}
//               </div>
//             </div>
//
//             {/* Graphics Needed */}
//             <div className="bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] rounded-2xl p-6">
//               <label className="block text-black dark:text-white font-semibold mb-4">Do you need custom graphics or stock images? *</label>
//               <div className="space-y-3">
//                 {['I will provide my own images', 'I need help sourcing stock images', 'I need custom graphics'].map(option => (
//                   <label key={option} className="flex items-center gap-3 cursor-pointer">
//                     <input type="radio" name="graphicsNeeded" value={option} checked={formData.graphicsNeeded === option} onChange={e => setFormData({ ...formData, graphicsNeeded: e.target.value })} className="w-4 h-4 accent-[#EC008C]" />
//                     <span className="text-black dark:text-white/80">{option}</span>
//                   </label>
//                 ))}
//               </div>
//             </div>
//
//             {/* Social Media */}
//             <div className="bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] rounded-2xl p-6">
//               <label className="block text-black dark:text-white font-semibold mb-2">Do you have any social media? please share your social media links. (Write "None" if you don't have any) *</label>
//               <textarea value={formData.socialMedia} onChange={e => setFormData({ ...formData, socialMedia: e.target.value })} rows={3} className="w-full p-4 rounded-xl bg-white dark:bg-white/5 border border-gray-300 dark:border-white/[0.08] text-black dark:text-white text-sm focus:border-[#EC008C]/40 focus:bg-white focus:shadow-[0_0_20px_rgba(236,0,140,0.1)] outline-none transition-all duration-300 resize-none placeholder-gray-400 dark:placeholder-white/30" placeholder="Share social media links or write None..." />
//             </div>
//
//             {/* Additional Info */}
//             <div className="bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] rounded-2xl p-6">
//               <label className="block text-black dark:text-white font-semibold mb-2">Anything else you'd like us to know about your project?</label>
//               <textarea value={formData.additionalInfo} onChange={e => setFormData({ ...formData, additionalInfo: e.target.value })} rows={3} className="w-full p-4 rounded-xl bg-white dark:bg-white/5 border border-gray-300 dark:border-white/[0.08] text-black dark:text-white text-sm focus:border-[#EC008C]/40 focus:bg-white focus:shadow-[0_0_20px_rgba(236,0,140,0.1)] outline-none transition-all duration-300 resize-none placeholder-gray-400 dark:placeholder-white/30" placeholder="Any additional information..." />
//             </div>
//
//             {/* How Found Us */}
//             <div className="bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] rounded-2xl p-6">
//               <label className="block text-black dark:text-white font-semibold mb-2">How did you find us?</label>
//               <input type="text" value={formData.howFoundUs} onChange={e => setFormData({ ...formData, howFoundUs: e.target.value })} className="w-full p-4 rounded-xl bg-white dark:bg-white/5 border border-gray-300 dark:border-white/[0.08] text-black dark:text-white text-sm focus:border-[#EC008C]/40 focus:bg-white focus:shadow-[0_0_20px_rgba(236,0,140,0.1)] outline-none transition-all duration-300 placeholder-gray-400 dark:placeholder-white/30" placeholder="e.g. Google, Instagram, a friend's referral..." />
//             </div>
//
//             {/* Personal Info */}
//             <div className="bg-gradient-to-br from-[#EC008C]/5 to-[#633585]/5 border border-gray-200 dark:border-white/[0.08] rounded-2xl p-6">
//               <h3 className="text-black dark:text-white font-bold text-lg mb-6">Your Information</h3>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//                 <div className="relative">
//                   <label className="block text-black dark:text-white font-semibold mb-2">Full Name *</label>
//                   <input {...nameField.inputProps} className="w-full p-4 rounded-xl bg-white dark:bg-white/5 border border-gray-300 dark:border-white/[0.08] text-black dark:text-white text-sm focus:border-[#EC008C]/40 focus:bg-white focus:shadow-[0_0_20px_rgba(236,0,140,0.1)] aria-invalid:border-red-500 outline-none transition-all duration-300 placeholder-gray-400 dark:placeholder-white/30" placeholder="Your full name" />
//                   <FieldMessage field={nameField} />
//                 </div>
//                 <div className="relative">
//                   <label className="block text-black dark:text-white font-semibold mb-2">Email Address *</label>
//                   <input {...emailField.inputProps} className="w-full p-4 rounded-xl bg-white dark:bg-white/5 border border-gray-300 dark:border-white/[0.08] text-black dark:text-white text-sm focus:border-[#EC008C]/40 focus:bg-white focus:shadow-[0_0_20px_rgba(236,0,140,0.1)] aria-invalid:border-red-500 outline-none transition-all duration-300 placeholder-gray-400 dark:placeholder-white/30" placeholder="your@email.com" />
//                   <FieldMessage field={emailField} />
//                 </div>
//               </div>
//               <div className="mt-5">
//                 <label className="block text-black dark:text-white font-semibold mb-2">Phone Number *</label>
//                 <input {...phoneField.inputProps} className="w-full p-4 rounded-xl bg-white dark:bg-white/5 border border-gray-300 dark:border-white/[0.08] text-black dark:text-white text-sm focus:border-[#EC008C]/40 focus:bg-white focus:shadow-[0_0_20px_rgba(236,0,140,0.1)] aria-invalid:border-red-500 outline-none transition-all duration-300 placeholder-gray-400 dark:placeholder-white/30" placeholder="(214) 234-5678" />
//                 <FieldMessage field={phoneField} />
//               </div>
//             </div>
//
//             {error && (
//               <p role="alert" className="text-center text-sm text-red-600 dark:text-red-400">{error}</p>
//             )}
//
//             {/* Submit Button */}
//             <div className="flex justify-center">
//               <button type="submit" disabled={loading} className="inline-flex items-center justify-center px-10 py-4 text-base font-semibold text-white rounded-xl hover:shadow-2xl hover:shadow-[#EC008C]/25 transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50" style={{ background: 'linear-gradient(135deg, #EC008C, #633585)' }}>
//                 {loading ? 'Submitting...' : 'Get My Mockup Design'} <Send className="ml-2 w-4 h-4" />
//               </button>
//             </div>
//           </form>
//         )}
//       </div>
//     </section>
//   );
// }
