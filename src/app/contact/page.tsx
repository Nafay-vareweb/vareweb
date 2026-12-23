'use client';

import { useEffect, useRef, useState, useCallback, Suspense } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { useSearchParams, useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from '@/components/Navigation';
import { submitContactForm, submitBookingForm } from '@/lib/formHandlers';
import { useEmailField, useNameField, usePhoneField } from '@/hooks/useContactFields';
import { FieldMessage } from '@/components/forms/FieldMessage';
import {
  Mail, Phone, MapPin, CheckCircle2,
  Clock, ArrowRight, Calendar,
  ChevronLeft, ChevronRight, ChevronDown, Zap,
  Facebook, Twitter, Linkedin, Instagram,
  Star, FileText, Search, Lock,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const heroChecklist = [
  'Response within 1 business day',
  'Free strategy session included',
  'No commitment required',
  "We'll tell you if we're not the right fit",
];

const glanceRows: { label: string; value: string; highlight?: 'orange' | 'green' }[] = [
  { label: 'Response Time', value: 'Within 1 Business Day', highlight: 'orange' },
  { label: 'Strategy Call Duration', value: '30 to 45 Minutes' },
  { label: 'Base Location', value: 'Dallas, TX · USA' },
  { label: 'Clients Served', value: '200+ across 15+ countries', highlight: 'green' },
  { label: 'Business Hours', value: 'Mon – Fri, 9am – 6pm CST' },
  { label: 'Cost of Strategy Call', value: 'Free, Always', highlight: 'green' },
];

const contactDetailsCard = [
  { icon: Mail, label: 'Email', value: 'contact@vareweb.com', href: 'mailto:contact@vareweb.com' },
  { icon: Phone, label: 'Phone', value: '+1 (469) 466-6031', href: 'tel:+14694666031' },
  { icon: Phone, label: 'Phone 2', value: '+1 (442) 233-6044', href: 'tel:+14422336044' },
  { icon: MapPin, label: 'Headquarters', value: '5400 Preston Oaks Rd, Dallas, TX 75254, USA', href: 'https://maps.app.goo.gl/VWgp48NrKJArhH6i7' },
  { icon: Star, label: 'Average Rating', value: '4.9 / 5.0 · 94% Retention', href: undefined },
];

const directContactRows = [
  { icon: Mail, title: 'Email Us Directly', value: 'contact@vareweb.com', href: 'mailto:contact@vareweb.com' },
  { icon: Phone, title: 'Call Us', value: '+1 (469) 466-6031 · Mon–Fri, 9am-6pm CST', href: 'tel:+14694666031' },
  { icon: Phone, title: 'Also Call Us', value: '+1 (442) 233-6044 · Mon–Fri, 9am-6pm CST', href: 'tel:+14422336044' },
  { icon: Linkedin, title: 'Connect on LinkedIn', value: 'linkedin.com/company/vareweb', href: 'https://linkedin.com/company/Vareweb' },
];

const businessHoursRows = [
  { day: 'Monday – Friday', hours: '9:00 AM – 6:00 PM' },
  { day: 'Saturday', hours: 'Closed' },
  { day: 'Sunday', hours: 'Closed' },
];

const nextSteps = [
  { icon: FileText, number: '01', tag: 'Submit', title: 'Fill In the Form Above', desc: 'Takes about 2 to 3 minutes. The more detail you give us about the project and the outcome you are after, the more specific and useful our response will be. There are no wrong answers and no fields designed to trap you into a sales conversation.' },
  { icon: Search, number: '02', tag: 'Review', title: 'We Review and Respond Within 1 Business Day', desc: 'A real person on the Vareweb team reads your submission and responds with a genuine assessment: what we can do, how we would approach it, and what we would need from you to get started. If we are not the right fit, we will say so directly and tell you why.' },
  { icon: Phone, number: '03', tag: 'Connect', title: 'Free 30-Minute Strategy Call', desc: 'If the initial response looks promising on both sides, we book a 30 to 45 minute strategy call. Video or phone, your choice. No commitment required. The goal of that call is to give you a clear picture of what the engagement would look like, what it would cost, and whether Vareweb is genuinely the right team for the project.' },
];

const contactFaqs = [
  {
    q: 'How much does a website cost?',
    a: 'Every business has different goals, so we don\'t believe in one-size-fits-all pricing. During your free consultation, we\'ll discuss your objectives, timeline, and investment range to recommend the solution that delivers the most value for your budget. You\'ll receive transparent pricing with no hidden fees or surprise costs.',
  },
  {
    q: 'Do I have to sign a long-term contract?',
    a: 'We believe long-term partnerships should be earned through results—not locked in through complicated contracts. During your consultation, we\'ll explain exactly how our plans work so you can decide what\'s best for your business. We value transparency and want you to feel confident every step of the way.',
  },
  {
    q: 'What exactly is included?',
    a: 'Every business has different goals, so the exact solution depends on your needs. Depending on the plan you choose, your package may include:',
    list: [
      'Custom High-Converting Website',
      'CRM & Lead Management',
      'AI Lead Follow-Up',
      'Missed Call Text Back',
      'Online Appointment Booking',
      'Review & Reputation Management',
      'Website Hosting & Maintenance',
      'Ongoing Support & Growth Consulting',
    ],
    extra: 'During your consultation, we\'ll recommend the best solution based on your business goals—not a one-size-fits-all package.',
  },
  {
    q: 'How long does it take to launch?',
    a: 'Most projects are launched within 7–14 business days, depending on the complexity of your website and how quickly we receive your content and feedback. Our goal is to get your business online—and generating leads—as quickly as possible without compromising quality.',
  },
  {
    q: 'Is Vareweb a good fit for my business?',
    a: 'We work best with local service businesses that want to generate more leads, automate follow-up, and grow consistently online. If you\'re looking for a long-term partner focused on helping your business grow—not just building a website—we\'re likely a great fit.',
    extra: 'If we don\'t believe we can genuinely help your business, we\'ll tell you honestly.',
  },
  {
    q: 'What happens during the consultation?',
    a: 'Your consultation is a relaxed, no-pressure conversation lasting about 15–20 minutes. We\'ll learn about your business, discuss your goals, answer your questions, and recommend the best strategy to help you grow online.',
    extra: 'Whether you decide to work with us or not, you\'ll leave the call with valuable insights you can use for your business.',
  },
  {
    q: 'Will I own my website?',
    a: 'Absolutely. We believe in complete transparency. We\'ll explain exactly how website ownership, hosting, and ongoing management work before you get started, so you\'ll always know what\'s included and how everything is managed.',
    extra: 'Our goal is to build long-term trust—not surprises.',
  },
  {
    q: 'How do I know this actually works?',
    a: 'We believe our clients tell our story better than we ever could. That\'s why we\'ve earned outstanding reviews on Google and Trustpilot, along with dozens of real video testimonials from business owners we\'ve helped. We encourage every prospective client to explore our reviews and see the results for themselves before making a decision.',
  },
  {
    q: 'Can you redesign my existing website?',
    a: 'Absolutely. Whether your current website needs a complete redesign or just a performance upgrade, we\'ll evaluate what\'s working, identify opportunities for improvement, and recommend the best solution to help your business generate more leads and customers.',
  },
  {
    q: 'What makes Vareweb different from other web design agencies?',
    a: 'Most agencies build websites. We build business growth systems.',
    extra: 'Our focus isn\'t just creating a beautiful website—it\'s helping your business attract more customers, automate follow-up, improve customer experience, and convert more leads into paying clients. By combining modern web design, CRM, AI-powered automation, and ongoing support, we become a long-term growth partner invested in your success.',
  },
];

const categoryToService: Record<string, string> = {
  'Website': 'Web Design',
  'Logo': 'Logo Design',
  'Ecommerce Solutions': 'eCommerce',
  'Animations': 'Web Design',
  'Web Portal': 'Custom Software',
  'Branding': 'Logo Design',
  'SEO': 'SEO Optimization',
  'SMM': 'Digital Marketing',
  'Print': 'Digital Marketing'
};

const socialMedia = [
  {
    icon: Facebook,
    name: 'Facebook',
    description: 'Follow us for updates',
    followers: '25K+ Followers',
    color: 'from-blue-600 to-blue-700',
    hoverShadow: 'hover:shadow-blue-500/25',
    link: 'https://www.facebook.com/vareweb',
  },
  {
    icon: Twitter,
    name: 'Twitter / X',
    description: 'Latest news & tips',
    followers: '4K+ Followers',
    color: 'from-gray-700 to-gray-800',
    hoverShadow: 'hover:shadow-gray-500/25',
    link: 'https://twitter.com/vareweb',
  },
  {
    icon: Linkedin,
    name: 'LinkedIn',
    description: 'Professional network',
    followers: '12K+ Connections',
    color: 'from-blue-700 to-blue-800',
    hoverShadow: 'hover:shadow-blue-600/25',
    link: 'https://www.linkedin.com/company/vareweb',
  },
  {
    icon: Instagram,
    name: 'Instagram',
    description: 'Behind the scenes',
    followers: '5K+ Followers',
    color: 'from-pink-500 via-purple-500 to-orange-400',
    hoverShadow: 'hover:shadow-pink-500/25',
    link: 'https://www.instagram.com/vareweb.us',
  },
];

const formInputClass = "w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.05] text-black dark:text-white text-sm placeholder:text-black/30 dark:placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-vare-purple-light/20 focus:border-vare-purple-light aria-invalid:border-red-500 aria-invalid:focus:ring-red-500/20 transition-all";

const bookingInputClass = "w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.05] text-black dark:text-white text-sm placeholder:text-black/30 dark:placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-vare-purple-light/20 focus:border-vare-purple-light transition-all";

type PackageFromUrlValue = { pkg: string; price: string; category: string | null };

/**
 * Reads ?package=&price=&category= (links from the pricing cards). Kept in
 * its own Suspense boundary: useSearchParams makes everything inside the
 * boundary client-only during static rendering, and when it wrapped the
 * whole page the server HTML had no content at all (bad for SEO, and the
 * footer jumped down once the page appeared).
 */
function PackageFromUrl({ onPackage }: { onPackage: (value: PackageFromUrlValue) => void }) {
  const searchParams = useSearchParams();
  useEffect(() => {
    const pkg = searchParams.get('package');
    const price = searchParams.get('price');
    if (pkg && price) onPackage({ pkg, price, category: searchParams.get('category') });
  }, [searchParams, onPackage]);
  return null;
}

function ContactContent() {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [selectedPrice, setSelectedPrice] = useState<string | null>(null);
  const [currentService, setCurrentService] = useState('Web Design');
  const [packageVisible, setPackageVisible] = useState(false);
  const applyPackageFromUrl = useCallback(({ pkg, price, category }: PackageFromUrlValue) => {
    setSelectedPackage(pkg);
    setSelectedPrice(price);
    setPackageVisible(true);
    if (category) {
      setCurrentService(categoryToService[category] || 'Web Design');
    }
    // Clean the URL without triggering a reload or losing state
    window.history.replaceState(null, '', '/contact');
  }, []);

  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLElement>(null);
  const calendarRef = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLElement>(null);
  const socialRef = useRef<HTMLElement>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  // Calendar state
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [booking, setBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '', lastName: '', email: '', phone: '', serviceType: 'Web Design', message: '',
    company: '', website: '', budget: '', timeline: '', howFound: '',
  });
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const router = useRouter();

  // Captcha states
  const [captchaAnswer, setCaptchaAnswer] = useState<number>(0);
  const [captchaQuestion, setCaptchaQuestion] = useState<string>('');
  const [userCaptcha, setUserCaptcha] = useState<string>('');
  const [captchaError, setCaptchaError] = useState<boolean>(false);

  const [bookingCaptchaAnswer, setBookingCaptchaAnswer] = useState<number>(0);
  const [bookingCaptchaQuestion, setBookingCaptchaQuestion] = useState<string>('');
  const [bookingUserCaptcha, setBookingUserCaptcha] = useState<string>('');
  const [bookingCaptchaError, setBookingCaptchaError] = useState<boolean>(false);

  useEffect(() => {
    const target = sessionStorage.getItem('scrollTarget');
    if (target) {
      sessionStorage.removeItem('scrollTarget');
      setTimeout(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 400);
    }
  }, []);

  // A brief from the game forge on /services/game-development arrives through sessionStorage.
  // Read on the first frame (not during render) so the server HTML still matches.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const brief = sessionStorage.getItem('gx-brief');
      if (!brief) return;
      sessionStorage.removeItem('gx-brief');
      setCurrentService('Game Development');
      setFormData((f) => ({ ...f, message: brief }));
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    setCaptchaQuestion(`${num1} + ${num2}`);
    setCaptchaAnswer(num1 + num2);

    const bNum1 = Math.floor(Math.random() * 10) + 1;
    const bNum2 = Math.floor(Math.random() * 10) + 1;
    setBookingCaptchaQuestion(`${bNum1} + ${bNum2}`);
    setBookingCaptchaAnswer(bNum1 + bNum2);
  }, []);

  // First name, last name, email and phone are all mandatory; email and phone must also be real.
  const onlyLetters = (v: string) => v.replace(/[^a-zA-Z\s]/g, ''); // only alphabets and spaces
  const firstNameField = useNameField(formData.fullName, (v) => setFormData((f) => ({ ...f, fullName: onlyLetters(v) })), { label: 'first name', autoComplete: 'given-name' });
  const lastNameField = useNameField(formData.lastName, (v) => setFormData((f) => ({ ...f, lastName: onlyLetters(v) })), { label: 'last name', autoComplete: 'family-name' });
  const emailField = useEmailField(formData.email, (email) => setFormData((f) => ({ ...f, email })), { required: true });
  const phoneField = usePhoneField(formData.phone, (phone) => setFormData((f) => ({ ...f, phone })), { required: true });

  const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];
  const serviceOptions = ['Web Design', 'Logo Design', 'Digital Marketing', 'SEO Optimization', 'eCommerce', 'Custom Software', 'Mobile App Development', 'GHL Development & Automation', 'Game Development','AI Chatbot', 'Brand Strategy', 'UI/UX Design' , 'Not Sure Yet'];
  const budgetOptions = ['Under $500','$500 – $1,000', '$1,500 – $5,000', '$5,000 – $15,000', '$15,000 – $50,000', '$50,000+'];
  const timelineOptions = ['ASAP', 'Within 1 Month', '1 to 3 Months', '3 to 6 Months', 'Just Exploring'];
  const howFoundOptions = ['Google Search', 'Referral', 'Social Media', 'LinkedIn', 'Pigeon','Other'];

  const getDaysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (month: number, year: number) => new Date(year, month, 1).getDay();
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const formatDateStr = (day: number) => {
    return `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const isPastDay = (day: number) => {
    const date = new Date(currentYear, currentMonth, day);
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return date < todayStart;
  };

  const isToday = (day: number) => {
    return currentYear === today.getFullYear() && currentMonth === today.getMonth() && day === today.getDate();
  };

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(currentYear - 1); }
    else setCurrentMonth(currentMonth - 1);
  };

  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(currentYear + 1); }
    else setCurrentMonth(currentMonth + 1);
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (parseInt(bookingUserCaptcha) !== bookingCaptchaAnswer) {
      setBookingCaptchaError(true);
      return;
    }
    setBookingCaptchaError(false);

    if (!selectedDate || !selectedTime) return;
    setBooking(true);
    const result = await submitBookingForm({
      name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      serviceType: formData.serviceType,
      preferredDate: selectedDate,
      preferredTime: selectedTime,
      message: formData.message || undefined,
    });
    if (result.ok) {
      setBookingSuccess(true);
      router.push(`/thank-you?source=booking${result.eventId ? `&eid=${encodeURIComponent(result.eventId)}` : ''}`);
    } else {
      alert(result.error ?? 'Failed to book appointment. Please try again.');
    }
    setBooking(false);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // The hero animates in with CSS (.vw-rise) from the first paint.

      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.querySelectorAll('.contact-detail'),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: contentRef.current, start: 'top 75%' } }
        );
        gsap.fromTo(
          contentRef.current.querySelector('.contact-form'),
          { y: 30, opacity: 0, scale: 0.98 },
          { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: contentRef.current, start: 'top 75%' } }
        );
      }

      if (calendarRef.current) {
        gsap.fromTo(
          calendarRef.current.querySelectorAll('.cal-anim'),
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: calendarRef.current, start: 'top 75%' } }
        );
      }

      if (mapRef.current) {
        gsap.fromTo(
          mapRef.current.querySelectorAll('.map-anim'),
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: mapRef.current, start: 'top 75%' } }
        );
      }

      if (socialRef.current) {
        gsap.fromTo(
          socialRef.current.querySelector('.section-header'),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: socialRef.current, start: 'top 75%' } }
        );
        gsap.fromTo(
          socialRef.current.querySelectorAll('.social-card'),
          { y: 50, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: socialRef.current.querySelector('.social-grid'), start: 'top 80%' } }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (parseInt(userCaptcha) !== captchaAnswer) {
      setCaptchaError(true);
      return;
    }
    setCaptchaError(false);
    setSending(true);

    const data = {
      name: `${formData.fullName} ${formData.lastName}`.trim(),
      email: formData.email,
      phone: formData.phone,
      business: formData.company || undefined,
      serviceType: currentService,
      message: [
        formData.message,
        formData.website && `Current Website: ${formData.website}`,
        formData.budget && `Approximate Budget: ${formData.budget}`,
        formData.timeline && `Ideal Start Timeline: ${formData.timeline}`,
        formData.howFound && `How They Found Us: ${formData.howFound}`,
      ].filter(Boolean).join('\n'),
      selectedPackage: packageVisible ? (selectedPackage || undefined) : undefined,
      selectedPrice: packageVisible ? (selectedPrice || undefined) : undefined,
    };
    const result = await submitContactForm(data);
    if (result.ok) {
      setSent(true);
      router.push(`/thank-you?source=contact${result.eventId ? `&eid=${encodeURIComponent(result.eventId)}` : ''}`);
    } else {
      alert(result.error ?? 'Something went wrong. Please try again.');
    }
    setSending(false);
  }, [formData, currentService, packageVisible, selectedPackage, selectedPrice, userCaptcha, captchaAnswer, router]);

  return (
    <>
      <Suspense fallback={null}>
        <PackageFromUrl onPackage={applyPackageFromUrl} />
      </Suspense>
      <Navigation />
      <main>

        {/* Hero */}
        <section ref={heroRef} className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-b from-gray-50 via-white to-white dark:from-[#1a0a2e] dark:via-[#2a1050] dark:to-[#1a0a2e]">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(123,77,187,0.06),transparent_50%)] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(123,77,187,0.3),transparent_50%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(58,26,112,0.04),transparent_50%)] dark:bg-[radial-gradient(ellipse_at_bottom_left,rgba(58,26,112,0.4),transparent_50%)]" />
            <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/[0.04] dark:bg-purple-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/[0.04] dark:bg-purple-400/10 rounded-full blur-3xl" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="vw-rise inline-flex items-center px-4 py-1.5 rounded-full bg-gray-100 dark:bg-white/10 border border-gray-200 dark:border-white/10 text-black/70 dark:text-white/90 text-xs font-bold uppercase tracking-widest mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-vare-purple mr-2" /> Contact Vareweb &nbsp;·&nbsp; Dallas, TX
                </span>
                <h1 className="vw-rise text-4xl sm:text-5xl md:text-6xl font-bold text-black dark:text-white mb-6 leading-[1.1]" style={{ '--vw-rise-delay': '100ms' } as React.CSSProperties}>
                  Let&apos;s Start With a <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink dark:text-vare-pink">Conversation, Not a Contract.</span>
                </h1>
                <p className="vw-rise text-lg text-black/70 dark:text-white/70 leading-relaxed mb-10" style={{ '--vw-rise-delay': '200ms' } as React.CSSProperties}>
                  Tell us what you are building or what is not working. We will come back to you within one business day with a genuine assessment of how we can help, or an honest note if we are not the right fit. No pitch deck. No pressure. No sales sequence in your inbox.
                </p>
                <div className="vw-rise grid grid-cols-1 sm:grid-cols-2 gap-3" style={{ '--vw-rise-delay': '300ms' } as React.CSSProperties}>
                  {heroChecklist.map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5 px-4 py-3 rounded-xl glass-card border border-gray-200 dark:border-white/10">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span className="text-black/80 dark:text-white/80 text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="vw-rise glass-card rounded-3xl border border-gray-200 dark:border-white/10 overflow-hidden shadow-2xl" style={{ '--vw-rise-delay': '400ms' } as React.CSSProperties}>
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/10">
                  <span className="text-black/70 dark:text-white/70 text-sm font-bold">Vareweb &nbsp;·&nbsp; At a Glance</span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-500 text-[11px] font-bold uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Accepting New Clients
                  </span>
                </div>
                <div className="divide-y divide-gray-200 dark:divide-white/10">
                  {glanceRows.map((row, i) => (
                    <div key={i} className="flex items-center justify-between px-6 py-4">
                      <span className="text-black/60 dark:text-white/60 text-sm">{row.label}</span>
                      <span className={`text-sm font-bold ${
                        row.highlight === 'orange' ? 'text-orange-500 dark:text-orange-400' :
                        row.highlight === 'green' ? 'text-emerald-600 dark:text-emerald-400' :
                        'text-black dark:text-white'
                      }`}>{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Contact Content ─── */}
        <section id="contact-form" ref={contentRef} className="py-24 sm:py-32 mesh-gradient-dark relative overflow-hidden">
          <div className="absolute inset-0 bg-background/50 backdrop-blur-3xl" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-16">

              {/* Left Column: Project Form */}
              <div className="lg:col-span-7">
                <div className="contact-form glass-card rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-vare-purple/10 blur-[100px] -mr-32 -mt-32" />

                  <div className="relative z-10">
                    <div className="mb-10">
                      <h2 className="text-2xl md:text-3xl font-bold text-black dark:text-white mb-3">Tell Us About Your Project</h2>
                      <p className="text-black/70 dark:text-white/65">Fill in what you can. The more context you give us, the more useful our first response will be. Required fields are marked with an asterisk.</p>
                    </div>

                    {sent ? (
                      <div className="text-center py-16">
                        <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-6">
                          <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-black dark:text-white mb-3">Message Sent!</h3>
                        <p className="text-black/60 dark:text-white/60 mb-8 max-w-sm mx-auto">Thank you for your interest. A member of our team will reach out to you shortly.</p>
                        <button
                          onClick={() => setSent(false)}
                          className="px-8 py-3 glass-card text-black dark:text-white font-bold rounded-xl hover:bg-white/10 transition-all"
                        >
                          Send Another
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        {selectedPackage && packageVisible && (
                          <div className="p-5 rounded-2xl bg-vare-purple/10 border border-vare-purple-light/20 flex items-center justify-between mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
                             <div>
                                <p className="text-[10px] uppercase font-bold text-vare-purple-light tracking-[0.2em] mb-1">Selected Package</p>
                                <p className="text-white font-bold text-lg">{selectedPackage}</p>
                             </div>
                             <div className="text-right">
                                <p className="text-[10px] uppercase font-bold text-white/40 tracking-[0.2em] mb-1">Price</p>
                                <p className="text-vare-purple font-bold text-lg">{selectedPrice}</p>
                             </div>
                          </div>
                        )}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-sm font-semibold text-black/70 dark:text-white/70 ml-1">First Name <span className="text-orange-500">*</span></label>
                            <input name="name" {...firstNameField.inputProps} className={formInputClass} placeholder="Daniel" />
                            <FieldMessage field={firstNameField} />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-semibold text-black/70 dark:text-white/70 ml-1">Last Name <span className="text-orange-500">*</span></label>
                            <input name="lastName" {...lastNameField.inputProps} className={formInputClass} placeholder="Richards" />
                            <FieldMessage field={lastNameField} />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-sm font-semibold text-black/70 dark:text-white/70 ml-1">Email Address <span className="text-orange-500">*</span></label>
                            <input name="email" {...emailField.inputProps} className={formInputClass} placeholder="daniel@yourbusiness.com" />
                            <FieldMessage field={emailField} />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-semibold text-black/70 dark:text-white/70 ml-1">Phone Number <span className="text-orange-500">*</span></label>
                            <input name="phone" {...phoneField.inputProps} className={formInputClass} placeholder="(214) 234-5678" />
                            <FieldMessage field={phoneField} />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-black/70 dark:text-white/70 ml-1">Business or Company Name <span className="text-black/40 dark:text-white/30 font-normal">Optional</span></label>
                          <input name="company" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} className={formInputClass} placeholder="Acme Corp" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-black/70 dark:text-white/70 ml-1">Current Website <span className="text-black/40 dark:text-white/30 font-normal">Optional</span></label>
                          <input name="website" value={formData.website} onChange={(e) => setFormData({ ...formData, website: e.target.value })} className={formInputClass} placeholder="https://yourbusiness.com" />
                          <p className="text-black/40 dark:text-white/30 text-xs ml-1">Leave blank if you do not have one yet.</p>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-black/70 dark:text-white/70 ml-1">Which Service Are You Interested In? <span className="text-orange-500">*</span></label>
                          <div className="relative">
                            <select
                              name="service"
                              value={currentService}
                              onChange={(e) => {
                                setCurrentService(e.target.value);
                                setPackageVisible(false);
                              }}
                              required
                              className={`${formInputClass} appearance-none pr-10`}
                            >
                              <option value="" disabled className="bg-white dark:bg-[#1a1028] text-black/40 dark:text-white/40">Select a service...</option>
                              {serviceOptions.map(opt => <option key={opt} value={opt} className="bg-white dark:bg-[#1a1028] text-black dark:text-white">{opt}</option>)}
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-black/30 dark:text-white/40">
                              <ArrowRight className="w-4 h-4 rotate-90" />
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-sm font-semibold text-black/70 dark:text-white/70 ml-1">Approximate Budget <span className="text-black/40 dark:text-white/30 font-normal">Optional</span></label>
                            <div className="relative">
                              <select
                                value={formData.budget}
                                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                                className={`${formInputClass} appearance-none pr-10`}
                              >
                                <option value="" className="bg-white dark:bg-[#1a1028] text-black/40 dark:text-white/40">Select a range...</option>
                                {budgetOptions.map(opt => <option key={opt} value={opt} className="bg-white dark:bg-[#1a1028] text-black dark:text-white">{opt}</option>)}
                              </select>
                              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-black/30 dark:text-white/40">
                                <ArrowRight className="w-4 h-4 rotate-90" />
                              </div>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-semibold text-black/70 dark:text-white/70 ml-1">Ideal Start Timeline <span className="text-black/40 dark:text-white/30 font-normal">Optional</span></label>
                            <div className="relative">
                              <select
                                value={formData.timeline}
                                onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                                className={`${formInputClass} appearance-none pr-10`}
                              >
                                <option value="" className="bg-white dark:bg-[#1a1028] text-black/40 dark:text-white/40">Select a timeline...</option>
                                {timelineOptions.map(opt => <option key={opt} value={opt} className="bg-white dark:bg-[#1a1028] text-black dark:text-white">{opt}</option>)}
                              </select>
                              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-black/30 dark:text-white/40">
                                <ArrowRight className="w-4 h-4 rotate-90" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-black/70 dark:text-white/70 ml-1">Tell Us About Your Project <span className="text-orange-500">*</span></label>
                          <textarea name="message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows={5} required className={`${formInputClass} resize-none`} placeholder="What are you trying to build or fix? What does success look like for this project? Any specific challenges or context that would help us understand your situation." />
                          <p className="text-black/40 dark:text-white/30 text-xs ml-1">The more you share, the more useful our first response will be. There are no wrong answers here.</p>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-black/70 dark:text-white/70 ml-1">How Did You Find Us? <span className="text-black/40 dark:text-white/30 font-normal">Optional</span></label>
                          <div className="relative">
                            <select
                              value={formData.howFound}
                              onChange={(e) => setFormData({ ...formData, howFound: e.target.value })}
                              className={`${formInputClass} appearance-none pr-10`}
                            >
                              <option value="" className="bg-white dark:bg-[#1a1028] text-black/40 dark:text-white/40">Select an option...</option>
                              {howFoundOptions.map(opt => <option key={opt} value={opt} className="bg-white dark:bg-[#1a1028] text-black dark:text-white">{opt}</option>)}
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-black/30 dark:text-white/40">
                              <ArrowRight className="w-4 h-4 rotate-90" />
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-black/70 dark:text-white/70 ml-1">Security Check: What is {captchaQuestion}?</label>
                          <input
                            required
                            className={`${formInputClass} ${captchaError ? 'border-red-500' : ''}`}
                            placeholder="Answer"
                            value={userCaptcha}
                            onChange={(e) => {
                              setUserCaptcha(e.target.value.replace(/\D/g, ''));
                              setCaptchaError(false);
                            }}
                          />
                          {captchaError && <p className="text-red-400 text-xs ml-1">Incorrect answer. Please try again.</p>}
                        </div>
                        <button
                          type="submit"
                          disabled={sending}
                          className="w-full py-4 gradient-purple text-white font-bold rounded-2xl hover:shadow-2xl hover:shadow-purple-500/30 transform hover:-translate-y-1 transition-all duration-500 disabled:opacity-50 flex items-center justify-center gap-3 group"
                        >
                          {sending ? (
                            <>
                              <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                              <span>Processing...</span>
                            </>
                          ) : (
                            <>
                              <span>Send My Project Details</span>
                              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </>
                          )}
                        </button>
                        <p className="flex items-center justify-center gap-1.5 text-black/40 dark:text-white/30 text-xs">
                          <Lock className="w-3 h-3" /> Your information is kept private and never shared or sold to third parties.
                        </p>
                      </form>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Contact Details & Info */}
              <div className="lg:col-span-5 space-y-6">

                {/* Contact Details Card */}
                <div className="contact-detail opacity-0 glass-card rounded-2xl border border-gray-200 dark:border-white/10 p-6">
                  <p className="text-black/40 dark:text-white/30 text-[10px] font-bold uppercase tracking-widest mb-5">Contact Details</p>
                  <div className="space-y-5">
                    {contactDetailsCard.map((item, i) => {
                      const Content = (
                        <div className="flex items-center gap-4">
                          <div className="w-9 h-9 rounded-lg bg-vare-purple/10 flex items-center justify-center flex-shrink-0 text-vare-purple-light">
                            <item.icon className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-black/40 dark:text-white/30 text-[10px] font-bold uppercase tracking-widest mb-0.5">{item.label}</p>
                            <p className="text-black dark:text-white text-sm font-semibold">{item.value}</p>
                          </div>
                        </div>
                      );
                      return item.href ? (
                        <a key={i} href={item.href} className="block hover:opacity-80 transition-opacity">{Content}</a>
                      ) : (
                        <div key={i}>{Content}</div>
                      );
                    })}
                  </div>
                </div>

                {/* Business Hours Card */}
                <div className="contact-detail opacity-0 glass-card rounded-2xl border border-gray-200 dark:border-white/10 p-6">
                  <div className="flex items-center justify-between mb-5">
                    <p className="text-black/40 dark:text-white/30 text-[10px] font-bold uppercase tracking-widest">Business Hours (CST)</p>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-widest">Open Now</span>
                  </div>
                  <div className="space-y-3">
                    {businessHoursRows.map((row, i) => (
                      <div key={i} className="flex items-center justify-between text-sm">
                        <span className="text-black/60 dark:text-white/50">{row.day}</span>
                        <span className={`font-semibold ${row.hours === 'Closed' ? 'text-black/40 dark:text-white/30' : 'text-black dark:text-white'}`}>{row.hours}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-black/40 dark:text-white/30 text-xs leading-relaxed mt-5 pt-5 border-t border-gray-200 dark:border-white/10">
                    Delivery team (Pakistan) operates 24/7 across time zones. Urgent project matters are handled continuously.
                  </p>
                </div>

                {/* Location Card */}
                <div className="contact-detail opacity-0 glass-card rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden">
                  <div className="flex items-center justify-between px-6 pt-6 pb-4">
                    <p className="text-black/40 dark:text-white/30 text-[10px] font-bold uppercase tracking-widest">Our Location &nbsp;·&nbsp; Dallas, TX</p>
                    <a href="https://maps.app.goo.gl/VWgp48NrKJArhH6i7" target="_blank" rel="noopener noreferrer" className="text-vare-purple-light text-xs font-bold hover:underline flex items-center gap-1">
                      Get Directions <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                  <a
                    href="https://maps.app.goo.gl/VWgp48NrKJArhH6i7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block h-36 group"
                  >
                    <div className="absolute inset-0 grayscale invert-[0.9] opacity-60 pointer-events-none">
                      <iframe
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        scrolling="no"
                        marginHeight={0}
                        marginWidth={0}
                        src="https://maps.google.com/maps?q=5400%20Preston%20Oaks%20Rd,%20Dallas,%20TX%2075254,%20USA&t=&z=14&ie=UTF8&iwloc=&output=embed"
                        title="Vareweb Dallas Location"
                      />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/10 transition-colors">
                      <span className="px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-full text-white text-[10px] font-bold uppercase tracking-widest">Open in Maps</span>
                    </div>
                  </a>
                  <p className="px-6 py-4 text-black/50 dark:text-white/40 text-xs">5400 Preston Oaks Rd, Dallas, TX 75254, USA</p>
                </div>

                {/* Prefer Direct Card */}
                <div className="contact-detail opacity-0 glass-card rounded-2xl border border-gray-200 dark:border-white/10 p-6">
                  <p className="text-black/40 dark:text-white/30 text-[10px] font-bold uppercase tracking-widest mb-5">Prefer to Reach Out Directly?</p>
                  <div className="space-y-2">
                    {directContactRows.map((row, i) => (
                      <a
                        key={i}
                        href={row.href}
                        className="flex items-center justify-between gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-white/[0.06] transition-colors group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-white/5 flex items-center justify-center flex-shrink-0 text-black dark:text-white">
                            <row.icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-black dark:text-white text-sm font-bold">{row.title}</p>
                            <p className="text-black/50 dark:text-white/40 text-xs truncate">{row.value}</p>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-black/20 dark:text-white/20 group-hover:translate-x-0.5 transition-transform flex-shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

          {/* What Happens Next Section */}
        <section className="py-24 relative overflow-hidden mesh-gradient-gold">
          <div className="absolute inset-0 bg-background/40" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-vare-purple font-bold uppercase tracking-widest text-xs mb-4">What Happens Next</p>
            <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-6">Three Steps From Your Form to a Clear Plan</h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl mx-auto text-lg mb-16 leading-relaxed">
              No mystery about what happens after you submit. Here is exactly what the next 48 hours look like.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {nextSteps.map((step, i) => (
                <div key={i} className="group p-8 rounded-3xl glass-card border border-gray-200 dark:border-white/5 hover:border-vare-purple/20 transition-all duration-500 text-left">
                  <p className="text-vare-purple font-black text-xs uppercase tracking-[0.2em] mb-4">{step.number} / {step.tag}</p>
                  <div className="w-16 h-16 rounded-2xl bg-gray-50 dark:bg-white/5 flex items-center justify-center mb-8 text-vare-purple border border-gray-200 dark:border-white/5 group-hover:scale-110 transition-transform">
                    <step.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-black dark:text-white mb-4">{step.title}</h3>
                  <p className="text-black/70 dark:text-white/65 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Mini FAQ ─── */}
        <section className="py-24 relative overflow-hidden bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div>
                <p className="text-vare-purple font-bold uppercase tracking-widest text-xs mb-4">Before You Submit</p>
                <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-6">Common Questions About Working With Vareweb</h2>
                <p className="text-black/60 dark:text-white/60 text-lg leading-relaxed">
                  The things people usually want to know before filling out a contact form. Answered directly.
                </p>
              </div>

              <div className="space-y-3">
                {contactFaqs.map((item, i) => {
                  const isOpen = openFaq === i;
                  return (
                    <div key={i} className="rounded-2xl glass-card border border-gray-200 dark:border-white/10 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : i)}
                        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                      >
                        <h3 className="text-black dark:text-white font-bold text-base">{item.q}</h3>
                        <span className="w-7 h-7 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center flex-shrink-0 text-vare-purple">
                          <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 space-y-3">
                          <p className="text-black/65 dark:text-white/60 text-sm leading-relaxed">{item.a}</p>
                          {item.list && (
                            <ul className="space-y-2">
                              {item.list.map((li, j) => (
                                <li key={j} className="flex items-start text-black/65 dark:text-white/60 text-sm leading-relaxed">
                                  <span className="w-1.5 h-1.5 rounded-full bg-vare-purple-light flex-shrink-0 mt-2 mr-3" />
                                  {li}
                                </li>
                              ))}
                            </ul>
                          )}
                          {item.extra && (
                            <p className="text-black/65 dark:text-white/60 text-sm leading-relaxed">{item.extra}</p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ─── In a Hurry? Call Us ─── */}
        <section id="book" className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-purple-50/30 dark:from-[#06030f] dark:via-[#120640] dark:to-[#0a0520]">
          {/* Ambient orbs */}
          <div className="absolute top-[-30%] left-[-10%] w-[500px] h-[500px] rounded-full opacity-10 dark:opacity-25 pointer-events-none"
            style={{ background: 'radial-gradient(circle,#7c4dbb,transparent 70%)', filter: 'blur(90px)' }} />
          <div className="absolute bottom-[-30%] right-[-10%] w-[400px] h-[400px] rounded-full opacity-10 dark:opacity-20 pointer-events-none"
            style={{ background: 'radial-gradient(circle,#ec4899,transparent 70%)', filter: 'blur(70px)' }} />

          <div className="relative z-10 max-w-7xl mx-auto px-2 sm:px-6 lg:px-0 py-20 sm:py-28">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

              {/* Animated phone orb */}
              <div className="relative flex-shrink-0 w-44 h-44 sm:w-56 sm:h-56 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-2 border-emerald-500/20 dark:border-emerald-500/15 animate-ping" style={{ animationDuration: '2.4s' }} />
                <div className="absolute inset-[12%] rounded-full border-2 border-emerald-500/25 dark:border-emerald-500/20 animate-ping" style={{ animationDuration: '2.4s', animationDelay: '0.4s' }} />
                <div className="absolute inset-[24%] rounded-full border-2 border-emerald-500/35 dark:border-emerald-500/30 animate-ping" style={{ animationDuration: '2.4s', animationDelay: '0.8s' }} />
                <div className="absolute inset-[30%] rounded-full border border-gray-300 dark:border-white/10" />
                <div
                  className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center shadow-[0_0_80px_rgba(124,77,187,0.4)] dark:shadow-[0_0_80px_rgba(124,77,187,0.55)]"
                  style={{ background: 'linear-gradient(135deg,#7c4dbb 0%,#a855f7 50%,#ec4899 100%)' }}
                >
                  <Phone className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
                </div>
              </div>

              {/* Vertical OR divider - desktop only */}
              <div className="hidden lg:flex flex-col items-center gap-3 flex-shrink-0">
                <div className="w-px h-20 bg-gradient-to-b from-transparent via-gray-300 dark:via-white/15 to-transparent" />
                <span className="w-9 h-9 rounded-full bg-gray-100 dark:bg-white/[0.06] border border-gray-200 dark:border-white/10 flex items-center justify-center text-[10px] font-black text-gray-400 dark:text-white/30 uppercase tracking-widest">or</span>
                <div className="w-px h-20 bg-gradient-to-b from-transparent via-gray-300 dark:via-white/15 to-transparent" />
              </div>

              {/* Copy + CTA */}
              <div className="flex-1 text-center lg:text-left">
                {/* Live badge */}
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-500/[0.08] border border-emerald-500/20 mb-7">
                  <span className="relative flex h-2 w-2 flex-shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-[0.2em]">Available · Mon–Fri · 9 AM – 6 PM CST</span>
                </div>

                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white leading-[1.05] mb-5">
                  In a Hurry?<br />
                  <span style={{
                    background: 'linear-gradient(135deg,#a855f7,#ec4899,#f59e0b)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>
                    Just Call Us.
                  </span>
                </h2>

                <p className="text-gray-600 dark:text-white/45 text-lg leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0">
                  No voicemail. No holding music. No forms. Real people on the other end - ready to talk about your project right now.
                </p>

                {/* Buttons row */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start flex-wrap gap-3">
                  {/* Click-to-call button */}
                  <a
                    href="tel:+14694666031"
                    className="group relative inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-white font-bold text-sm transition-all duration-300 hover:-translate-y-0.5 overflow-hidden"
                    style={{ background: 'linear-gradient(135deg,#7c4dbb,#a855f7,#ec4899)', boxShadow: '0 4px 20px rgba(124,77,187,0.3)' }}
                    onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 6px 30px rgba(124,77,187,0.5)')}
                    onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 4px 20px rgba(124,77,187,0.3)')}
                  >
                    <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
                    <Phone className="w-4 h-4 relative z-10 flex-shrink-0 group-hover:rotate-12 transition-transform duration-300" />
                    <span className="relative z-10 tracking-tight whitespace-nowrap">+1 (469) 466-6031</span>
                  </a>

                  {/* Second number, same click-to-call treatment */}
                  <a
                    href="tel:+14422336044"
                    className="group relative inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-white font-bold text-sm transition-all duration-300 hover:-translate-y-0.5 overflow-hidden"
                    style={{ background: 'linear-gradient(135deg,#7c4dbb,#a855f7,#ec4899)', boxShadow: '0 4px 20px rgba(124,77,187,0.3)' }}
                    onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 6px 30px rgba(124,77,187,0.5)')}
                    onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 4px 20px rgba(124,77,187,0.3)')}
                  >
                    <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
                    <Phone className="w-4 h-4 relative z-10 flex-shrink-0 group-hover:rotate-12 transition-transform duration-300" />
                    <span className="relative z-10 tracking-tight whitespace-nowrap">+1 (442) 233-6044</span>
                  </a>

                  {/* Scroll-to-calendar button */}
                  <button
                    onClick={() => document.getElementById('apointment')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                    className="group relative inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition-all duration-300 hover:-translate-y-0.5 overflow-hidden border-2 border-vare-purple/40 dark:border-vare-purple/50 bg-white dark:bg-white/[0.04] text-gray-800 dark:text-white hover:border-vare-purple hover:bg-purple-50 dark:hover:bg-white/[0.08]"
                  >
                    <Calendar className="w-4 h-4 flex-shrink-0 text-vare-purple group-hover:scale-110 transition-transform duration-300" />
                    <span className="tracking-tight whitespace-nowrap">Book a Meeting</span>
                  </button>
                </div>

                {/* Response stat */}
                <div className="flex items-center gap-2 mt-6 justify-center lg:justify-start">
                  <Zap className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
                  <span className="text-gray-500 dark:text-white/30 text-xs font-medium">
                    Avg. response time: <span className="text-gray-700 dark:text-white/55 font-bold">under 2 minutes</span>
                  </span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Booking Section */}
        <section id='apointment' ref={calendarRef} className="py-24 sm:py-32 bg-background relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/10 dark:via-white/10 to-transparent" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="cal-anim text-center mb-12 opacity-0">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-vare-purple/10 text-vare-purple text-xs font-bold uppercase tracking-widest mb-6 border border-vare-purple/20">
                <Calendar className="w-4 h-4 mr-2" /> Booking System
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-black dark:text-white mb-6">
                Schedule a Discovery Call
              </h2>
              <p className="text-black/60 dark:text-white/60 max-w-2xl mx-auto text-lg leading-relaxed">
                Schedule a discovery call with our experts to discuss your project in detail. No obligation, just a conversation about your future.
              </p>
            </div>
            <div className="cal-anim rounded-3xl border border-gray-200 dark:border-white/[0.06] bg-white  dark:bg[#0A0612] overflow-hidden shadow-lg opacity-0">
              <iframe
                src="https://link.vareweb.com/widget/booking/LOGnrv1akYY0kI7qk4eY"
                style={{ width: '100%', minHeight: '700px', border: 'none', overflow: 'hidden' }}
                scrolling="no"
                id="LOGnrv1akYY0kI7qk4eY_1782354360220"
                title="Book a consultation with Vareweb"
              />
            </div>
            <Script src="https://link.vareweb.com/js/form_embed.js" strategy="lazyOnload" />
          </div>
        </section>

        {/* Map / Location Section */}
        <section ref={mapRef} className="py-24 sm:py-32 mesh-gradient-dark relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="map-anim opacity-0">
                <span className="text-vare-purple-light font-bold uppercase tracking-widest text-xs mb-4 block">Our Presence</span>
                <h2 className="text-3xl md:text-5xl font-bold text-black dark:text-white mb-8">
                  Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple-light to-blue-400">Headquarter</span>
                </h2>

                <div className="space-y-8 mb-12">
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-vare-purple flex-shrink-0 border border-white/10">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-black dark:text-white font-bold text-lg mb-1">Global HQ</h4>
                      <p className="text-black/60 dark:text-white/60 leading-relaxed">5400 Preston Oaks Rd, Dallas, TX 75254, USA</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-vare-purple flex-shrink-0 border border-white/10">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-black dark:text-white font-bold text-lg mb-1">Business Hours</h4>
                      <p className="text-black/60 dark:text-white/60 leading-relaxed">Mon - Fri: 9:00 AM - 6:00 PM CST<br />Sat: 10:00 AM - 2:00 PM CST</p>
                    </div>
                  </div>
                </div>

                <div className="p-8 rounded-3xl glass-card border border-white/5 bg-gradient-to-br from-white/[0.03] to-transparent">
                  <p className="text-black/80 dark:text-white/80  italic text-lg leading-relaxed mb-6">
                    &quot;Our doors are always open for visionary entrepreneurs looking to build something extraordinary.&quot;
                  </p>
                  <p className="text-vare-purple font-bold">- The Vareweb Team</p>
                </div>
              </div>

              <div className="map-anim opacity-0 relative">
                <div className="absolute -inset-4 bg-vare-purple/20 blur-3xl opacity-50 rounded-full" />
                <a
                  href="https://maps.app.goo.gl/VWgp48NrKJArhH6i7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block glass-card rounded-3xl overflow-hidden border border-black/10 shadow-2xl aspect-square group cursor-pointer"
                >
                  <div className="absolute inset-0 grayscale invert-[0.9] opacity-60 pointer-events-none">
                    <iframe
                      width="100%"
                      height="100%"
                      frameBorder="0"
                      scrolling="no"
                      marginHeight={0}
                      marginWidth={0}
                      src="https://maps.google.com/maps?q=5400%20Preston%20Oaks%20Rd,%20Dallas,%20TX%2075254,%20USA&t=&z=14&ie=UTF8&iwloc=&output=embed"
                      title="Google Map"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#0a0612] via-white/20 to-transparent pointer-events-none" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center group-hover:scale-110 transition-transform duration-500">
                      <div className="w-16 h-16 rounded-full gradient-purple flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(124,77,187,0.5)] relative">
                        <MapPin className="w-8 h-8 text-white" />
                        <div className="absolute inset-0 rounded-full border border-white/50 animate-ping opacity-20" />
                      </div>
                      <div className="px-5 py-2.5 bg-black/60 backdrop-blur-md rounded-2xl border border-white/10 shadow-xl group-hover:bg-black/80 transition-all">
                        <p className="text-white font-bold text-xs">Vareweb Dallas HQ</p>
                        <p className="text-white/40 text-[9px] mt-1 uppercase tracking-widest font-bold">Open in Maps</p>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Social Media Section */}
        <section ref={socialRef} className="py-24 sm:py-32 bg-white dark:bg-[#0a0612] relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-vare-purple/10 blur-[120px] rounded-full -translate-y-1/2 -translate-x-1/2" />
            <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-vare-purple/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

              <div className="lg:col-span-6 section-header opacity-0">
                <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gray-50 dark:bg-white/5 text-vare-purple-light text-xs font-bold uppercase tracking-widest mb-6 border border-gray-200 dark:border-white/[0.08]">
                  Digital Footprint
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-black dark:text-white mb-8">
                  Connect <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple-light to-blue-400">With Us</span>
                </h2>
                <p className="text-black/80 dark:text-white/50 text-lg mb-12 leading-relaxed max-w-xl">
                  Follow our journey and stay updated with the latest trends in digital innovation. We're active across all major platforms.
                </p>

                <div className="social-grid grid grid-cols-2 gap-4">
                  {socialMedia.map((social) => (
                    <a
                      key={social.name}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="social-card group relative p-8 rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl opacity-0"
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${social.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />
                      <div className="relative z-10">
                        <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gray-200 dark:group-hover:bg-white/20 transition-all">
                          <social.icon className="w-6 h-6 text-black dark:text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-black dark:text-white mb-2">{social.name}</h3>
                        <p className="text-black dark:text-white/60 text-sm font-medium">{social.followers}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 relative block mt-12 lg:mt-0">
                <div className="relative aspect-square flex items-center justify-center">
                  {/* Background Glow */}
                  <div className="absolute inset-0 bg-vare-purple/10 blur-[120px] rounded-full animate-pulse" />

                  {/* Central Core Orb */}
                  <div className="relative w-48 h-48 rounded-full gradient-purple p-px shadow-[0_0_60px_rgba(124,77,187,0.3)] group-hover:scale-105 transition-transform duration-700">
                    <div className="w-full h-full rounded-full bg-gray-50 dark:bg-[#0a0612] flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-vare-purple/20 via-transparent to-vare-pink/20" />
                      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,rgba(124,77,187,0.15)_1px,transparent_1px)] dark:bg-[radial-gradient(circle_at_center,rgb(255, 255, 255)_1px,transparent_1px)] bg-[length:12px_12px]" />
                      <div className="relative z-10 w-24 h-24 rounded-full border border-black dark:border-white/50 flex items-center justify-center shadow-inner">
                        <div className="w-16 h-16 rounded-full gradient-gold flex items-center justify-center animate-pulse">
                          <Zap className="w-8 h-8 text-black dark:text-white" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floating Data Nodes */}
                  <div className="absolute inset-0">
                    {/* Node 1: Email */}
                    <div className="absolute top-[15%] left-[10%] animate-float" style={{ animationDelay: '0s' }}>
                      <div className="glass-card px-5 py-3 rounded-2xl border border-gray-200 dark:border-white/10 flex items-center gap-3 backdrop-blur-xl shadow-2xl">
                        <div className="w-8 h-8 rounded-lg gradient-purple flex items-center justify-center">
                          <Mail className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-black dark:text-white font-bold text-sm tracking-tight text-glow">contact@vareweb.com</span>
                      </div>
                    </div>

                    {/* Node 2: Phone */}
                    <div className="absolute top-[40%] right-[-5%] animate-float" style={{ animationDelay: '1.5s' }}>
                      <div className="glass-card px-5 py-3 rounded-2xl border border-vare-purple/20 flex items-center gap-3 backdrop-blur-xl shadow-2xl">
                        <div className="w-8 h-8 rounded-lg bg-vare-purple/20 flex items-center justify-center">
                          <Phone className="w-4 h-4 text-vare-purple" />
                        </div>
                        <div className="flex flex-col leading-tight">
                          <span className="text-black dark:text-white font-bold text-sm tracking-tight text-glow">+1 (469) 466-6031</span>
                          <span className="text-black dark:text-white font-bold text-sm tracking-tight text-glow">+1 (442) 233-6044</span>
                        </div>
                      </div>
                    </div>

                    {/* Node 3: Location */}
                    <div className="absolute bottom-[15%] left-[20%] animate-float" style={{ animationDelay: '0.8s' }}>
                      <div className="glass-card px-5 py-3 rounded-2xl border border-gray-200 dark:border-white/10 flex items-center gap-3 backdrop-blur-xl shadow-2xl">
                        <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-white/10 flex items-center justify-center">
                          <MapPin className="w-4 h-4 text-black dark:text-white" />
                        </div>
                        <span className="text-black dark:text-white/80 font-bold text-sm tracking-tight">Dallas, TX HQ</span>
                      </div>
                    </div>

                    {/* Orbital Rings */}
                    <div className="absolute inset-0 border border-black/5 dark:border-white/5 rounded-full scale-125 rotate-12 opacity-20 pointer-events-none" />
                    <div className="absolute inset-0 border border-black/5 dark:border-white/5 rounded-full scale-110 -rotate-12 opacity-15 pointer-events-none" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default function ContactPage() {
  return <ContactContent />;
}
