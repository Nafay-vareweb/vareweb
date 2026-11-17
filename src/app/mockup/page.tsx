import Script from 'next/script';

export default function MockupDesignPage() {
  return (
    <section id="mockup" className="min-h-screen bg-white dark:bg-[#0a0612] relative overflow-hidden py-20">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 w-[800px] h-[800px] -translate-x-1/2 bg-[#633585]/8 rounded-full blur-[200px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#EC008C] to-transparent mx-auto mb-6" />
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-black dark:text-white mb-4">
            Let&apos;s Create Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC008C] to-[#633585]">Perfect Design</span>
          </h1>
          <p className="text-lg text-black/80 dark:text-white/50 max-w-2xl mx-auto">
            Tell us about your vision. Answer a few questions and we&apos;ll craft the perfect mockup design tailored to your needs.
          </p>
        </div>

        {/* Form Section */}
        <div className="rounded-3xl border border-gray-200 dark:border-white/[0.08] bg-white overflow-hidden shadow-lg">
          <iframe
            src="https://link.vareweb.com/widget/form/SlyatIWFaijMdq1jgImi"
            style={{ width: '100%', height: '100%', minHeight: '700px', border: 'none', borderRadius: '3px' }}
            id="inline-SlyatIWFaijMdq1jgImi"
            data-layout="{'id':'INLINE'}"
            data-trigger-type="alwaysShow"
            data-trigger-value=""
            data-activation-type="alwaysActivated"
            data-activation-value=""
            data-deactivation-type="neverDeactivate"
            data-deactivation-value=""
            data-form-name="Vareweb Website Requirement Form"
            data-height="2703"
            data-layout-iframe-id="inline-SlyatIWFaijMdq1jgImi"
            data-form-id="SlyatIWFaijMdq1jgImi"
            data-cookie-consent="true"
            data-cookie-consent-provider="auto"
            title="Vareweb Website Requirement Form"
          />
        </div>
        <Script src="https://link.vareweb.com/js/form_embed.js" strategy="lazyOnload" />
      </div>
    </section>
  );
}
