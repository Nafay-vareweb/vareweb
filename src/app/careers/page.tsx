'use client'

import { useState, useEffect, useRef } from 'react'
import { submitCareerForm } from '@/lib/formHandlers'
import { useEmailField, useNameField, usePhoneField, validateFields } from '@/hooks/useContactFields'
import { FieldMessage } from '@/components/forms/FieldMessage'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Briefcase,
  MapPin,
  Clock,
  DollarSign,
  Users,
  ChevronDown,
  ChevronUp,
  Send,
  Loader2,
  Building2,
  Globe,
  FileText,
  ArrowRight,
  Star,
  Zap,
  Heart,
  Target,
  Quote,
  Camera,
  Sparkles,
  User,
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import Navigation from '@/components/Navigation'
import { getActiveJobs } from '@/lib/careers'


gsap.registerPlugin(ScrollTrigger)

interface JobListing {
  id: string
  title: string
  department: string
  location: string
  type: string
  salary: string | null
  description: string
  requirements: string
  isActive: boolean
}

const perks = [
  { icon: Zap, title: 'Fast Growth', description: 'Work on cutting-edge projects and grow your skills rapidly' },
  { icon: Heart, title: 'Health & Wellness', description: 'Comprehensive health insurance and wellness programs' },
  { icon: Globe, title: 'Remote Friendly', description: 'Work from anywhere with flexible hours and remote options' },
  { icon: Target, title: 'Learning Budget', description: 'Dedicated budget for courses, conferences, and certifications' },
  { icon: Star, title: 'Competitive Pay', description: 'Industry-leading compensation with performance bonuses' },
  { icon: Users, title: 'Great Team', description: 'Collaborative, supportive team of talented professionals' },
]

const testimonials = [
  {
    quote: "Joining Vareweb was the best career decision I've made. The growth opportunities are endless and the team is incredibly supportive.",
    name: 'Nafay S.',
    role: 'Senior Developer',
    tenure: '1 years at Vareweb',
  },
  {
    quote: "The remote-first culture here gives me the freedom to do my best work while maintaining a great work-life balance.",
    name: 'Sarah M.',
    role: 'UX Designer',
    tenure: '2 years at Vareweb',
  },
  {
    quote: "I've learned more in my first year at Vareweb than in the previous five years combined. The learning culture is unmatched.",
    name: 'David K.',
    role: 'Project Manager',
    tenure: '1 year at Vareweb',
  },
]

const galleryItems = [
  { title: 'Team Offsite 2024', gradient: 'from-vare-purple to-purple-700' },
  { title: 'Hackathon Winners', gradient: 'from-blue-600 to-cyan-500' },
  { title: 'Annual Celebration', gradient: 'from-vare-purple to-vare-pink' },
  { title: 'Remote Team Meetup', gradient: 'from-teal-500 to-emerald-500' },
  { title: 'Workshop Session', gradient: 'from-pink-500 to-rose-400' },
  { title: 'Team Building Day', gradient: 'from-indigo-600 to-violet-500' },
]

type TeamMsg = { id: number; name: string; color: string; text: string }

const teamChatScript: Omit<TeamMsg, 'id'>[] = [
  { name: 'Sarah · Design', color: 'from-vare-pink to-rose-400', text: 'Just shipped the new dashboard redesign 🎉' },
  { name: 'Marcus · Engineering', color: 'from-blue-500 to-cyan-400', text: 'Demo looked incredible, great work team' },
  { name: 'Priya · Marketing', color: 'from-emerald-500 to-teal-400', text: 'Friday town hall in 10 - grab your coffee ☕' },
  { name: 'You', color: 'from-vare-purple to-vare-purple-light', text: 'Excited to be part of this 👋' },
]

// Live "team chat" mockup for the hero's right side - browser-chrome frame
// with a self-playing typing animation, matching the demo-mockup pattern
// used across the site's service pages.
function HeroTeamChatMockup() {
  const [messages, setMessages] = useState<TeamMsg[]>([])
  const [typing, setTyping] = useState(false)
  const [typingName, setTypingName] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let cancelled = false
    const timers: number[] = []
    const wait = (ms: number) =>
      new Promise<void>((res) => {
        const id = window.setTimeout(() => res(), ms)
        timers.push(id as unknown as number)
      })

    async function run() {
      let id = 0
      for (const m of teamChatScript) {
        if (cancelled) return
        setTyping(true)
        setTypingName(m.name)
        await wait(550)
        if (cancelled) return
        setTyping(false)
        setTypingName(null)

        const newId = ++id
        setMessages((prev) => [...prev, { id: newId, name: m.name, color: m.color, text: '' }])

        const chars = Array.from(m.text)
        for (let i = 0; i < chars.length; i++) {
          if (cancelled) return
          await wait(22)
          if (cancelled) return
          setMessages((prev) => prev.map((msg) => (msg.id === newId ? { ...msg, text: msg.text + chars[i] } : msg)))
        }
        await wait(500)
      }
    }
    run()

    return () => {
      cancelled = true
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, typing])

  return (
    <div className="animate-hero relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="w-full rounded-2xl border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-[#0d1225]/80 overflow-hidden shadow-2xl">
        {/* Browser chrome */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-200 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02]">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex-1 mx-2 px-3 py-1 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/[0.06] rounded-md text-[9px] text-black/35 dark:text-white/30 font-mono text-center truncate">
            vareweb.com/team &mdash; #general
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-black dark:text-white text-xs font-bold">Team is online</span>
            </div>
            <Badge className="bg-gray-100 dark:bg-white/5 text-black/50 dark:text-white/50 border-gray-200 dark:border-white/10 text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full">
              Remote
            </Badge>
          </div>

          <div ref={scrollRef} className="space-y-3.5 h-[220px] sm:h-[260px] overflow-y-auto pr-1">
            {messages.map((m) => (
              <div key={m.id} className="flex gap-2.5 items-start">
                <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${m.color} flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white text-[9px] font-black">{m.name[0]}</span>
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-black/40 dark:text-white/35 mb-1">{m.name}</p>
                  <div className="inline-block rounded-xl rounded-tl-sm bg-gray-100 dark:bg-white/[0.06] px-3 py-2 text-[13px] text-black dark:text-white/90 leading-snug">
                    {m.text}
                  </div>
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex gap-2.5 items-start">
                <div className="w-7 h-7 rounded-full bg-gray-200 dark:bg-white/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-black/40 dark:text-white/40 text-[9px] font-black">{typingName?.[0]}</span>
                </div>
                <div className="rounded-xl rounded-tl-sm bg-gray-100 dark:bg-white/[0.06] px-3 py-2.5 flex items-center gap-1">
                  <span className="dot-pulse inline-block w-1.5 h-1.5 rounded-full bg-black/30 dark:bg-white/40" />
                  <span className="dot-pulse inline-block w-1.5 h-1.5 rounded-full bg-black/20 dark:bg-white/30" />
                  <span className="dot-pulse inline-block w-1.5 h-1.5 rounded-full bg-black/10 dark:bg-white/20" />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="p-3.5 sm:p-4 border-t border-gray-200 dark:border-white/[0.06] flex items-center gap-2.5 sm:gap-3">
          <input
            readOnly
            value="Say hi to the team..."
            className="flex-1 min-w-0 px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] text-black/35 dark:text-white/25 text-xs"
          />
          <a
            href="#testimonials"
            className="flex-shrink-0 px-4 py-2.5 rounded-xl gradient-purple text-white text-[11px] sm:text-xs font-bold whitespace-nowrap hover:shadow-lg hover:shadow-vare-purple/30 transition-shadow"
          >
            Meet the Team
          </a>
        </div>
      </div>
    </div>
  )
}

export default function CareersPage() {
  const [jobs] = useState<JobListing[]>(getActiveJobs() as any)
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null)
  const [showApplyForm, setShowApplyForm] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [expandedJob, setExpandedJob] = useState<string | null>(null)
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', portfolioUrl: '', linkedinUrl: '',
    experience: '', education: '', skills: '', coverLetter: '',
  })
  const modalRef = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  
  // Name, email and phone are all required to apply. Step 1's fields unmount once
  // you move on, so "Next" checks them itself (see the footer buttons) — the browser can't.
  const nameField = useNameField(form.fullName, (v) => setForm(p => ({ ...p, fullName: v.replace(/[^a-zA-Z\s]/g, '') })))
  const emailField = useEmailField(form.email, (email) => setForm(p => ({ ...p, email })), { required: true })
  const phoneField = usePhoneField(form.phone, (phone) => setForm(p => ({ ...p, phone })), { required: true })

  const heroRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.fromTo(heroRef.current.querySelectorAll('.animate-hero'),
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out', delay: 0.5 }
        )
      }
      if (statsRef.current) {
        gsap.fromTo(statsRef.current.querySelectorAll('.animate-stat'),
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: statsRef.current, start: 'top 85%' } }
        )
      }
      gsap.utils.toArray<HTMLElement>('.animate-perk').forEach((el) => {
        gsap.fromTo(el, { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%' } }
        )
      })
      gsap.utils.toArray<HTMLElement>('.animate-job').forEach((el) => {
        gsap.fromTo(el, { x: -30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%' } }
        )
      })
      // Testimonials animation
      gsap.fromTo(
        '.testimonials-header',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '#testimonials', start: 'top 75%' } }
      )
      gsap.utils.toArray<HTMLElement>('.testimonial-card').forEach((el) => {
        gsap.fromTo(el, { y: 50, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }
        )
      })
      // Gallery animation
      gsap.fromTo(
        '.gallery-header',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '#gallery', start: 'top 75%' } }
      )
      gsap.utils.toArray<HTMLElement>('.gallery-card').forEach((el) => {
        gsap.fromTo(el, { y: 40, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }
        )
      })
    })
    return () => ctx.revert()
  }, [])

  const handleApply = (job: JobListing, e: React.MouseEvent) => {
    // Particle burst from button
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const colors = ['#7c4dbb', '#a855f7', '#ec4899', '#f59e0b', '#06b6d4']
    for (let i = 0; i < 28; i++) {
      const p = document.createElement('div')
      const size = 5 + Math.random() * 8
      p.style.cssText = `position:fixed;z-index:99999;pointer-events:none;width:${size}px;height:${size}px;border-radius:${Math.random() > 0.5 ? '50%' : '2px'};background:${colors[Math.floor(Math.random() * colors.length)]};left:${cx}px;top:${cy}px;transform:translate(-50%,-50%)`
      document.body.appendChild(p)
      const angle = (i / 28) * Math.PI * 2
      const dist = 60 + Math.random() * 140
      gsap.to(p, {
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 40,
        opacity: 0,
        scale: 0,
        rotation: Math.random() * 360,
        duration: 0.7 + Math.random() * 0.5,
        ease: 'power2.out',
        onComplete: () => p.remove(),
      })
    }
    setTimeout(() => {
      setSelectedJob(job)
      setStep(1)
      setForm({ fullName: '', email: '', phone: '', portfolioUrl: '', linkedinUrl: '', experience: '', education: '', skills: '', coverLetter: '' })
      nameField.reset()
      emailField.reset()
      phoneField.reset()
      setShowApplyForm(true)
    }, 180)
  }

  const closeModal = () => {
    if (modalRef.current && backdropRef.current) {
      gsap.to(modalRef.current, { y: 60, opacity: 0, scale: 0.95, duration: 0.3, ease: 'power2.in', onComplete: () => setShowApplyForm(false) })
      gsap.to(backdropRef.current, { opacity: 0, duration: 0.3 })
    } else {
      setShowApplyForm(false)
    }
  }

  useEffect(() => {
    if (showApplyForm && modalRef.current && backdropRef.current) {
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.35 })
      gsap.fromTo(modalRef.current, { y: 80, opacity: 0, scale: 0.88 }, { y: 0, opacity: 1, scale: 1, duration: 0.55, ease: 'back.out(1.5)' })
    }
  }, [showApplyForm])

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedJob) return
    setSubmitting(true)
    const result = await submitCareerForm({
      position:     [selectedJob.title, selectedJob.department].filter(Boolean).join(' — '),
      fullName:     form.fullName,
      email:        form.email,
      phone:        form.phone,
      portfolioUrl: form.portfolioUrl,
      linkedinUrl:  form.linkedinUrl,
      experience:   form.experience,
      education:    form.education,
      skills:       form.skills,
      coverLetter:  form.coverLetter,
    })
    if (result.ok) {
      toast.success('Application submitted successfully!')
      setShowApplyForm(false)
      setSelectedJob(null)
      router.push(`/thank-you?source=careers${result.eventId ? `&eid=${encodeURIComponent(result.eventId)}` : ''}`)
    } else {
      toast.error(result.error ?? 'Something went wrong. Please try again.')
    }
    setSubmitting(false)
  }

  const typeColors: Record<string, string> = {
    'Full-Time': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
    'Part-Time': 'bg-blue-500/15 text-blue-400 border-blue-500/20',
    'Contract': 'bg-amber-500/15 text-amber-400 border-amber-500/20',
    'Internship': 'bg-purple-500/15 text-vare-purple-light border-purple-500/20',
  }

  return (
    <>
      <Navigation />

      {/* Hero */}
      <section ref={heroRef} className="relative min-h-[90vh] flex items-center mesh-gradient-purple overflow-hidden">
        <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px]" />
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-[600px] h-[600px] rounded-full bg-vare-purple/20 blur-[150px] animate-pulse" />
          <div className="absolute bottom-20 left-20 w-[500px] h-[500px] rounded-full bg-vare-purple/10 blur-[120px]" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
            <div className="max-w-4xl">
              <Badge className="animate-hero bg-white/5 text-black/90 border-black/10 dark:text-white/90 dark:border-white/10 mb-8 px-5 py-2 text-xs font-black uppercase tracking-[0.2em] rounded-full">
                <Briefcase className="h-3.5 w-3.5 mr-2 text-vare-purple-light" />
                Global Opportunities
              </Badge>
              <h1 className="animate-hero text-5xl sm:text-7xl lg:text-8xl font-black text-black dark:text-white leading-[0.85] mb-8 ">
                Build the <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">
                  Next Era
                </span>
              </h1>
              <p className="animate-hero text-lg md:text-xl text-black/70 dark:text-white/70 mb-12 max-w-xl leading-relaxed font-medium">
                Join a collective of elite engineers, designers, and visionaries. We don&apos;t just fill roles; we architect career legacies.
              </p>
              <div className="animate-hero flex flex-wrap gap-6">
                <a href="#openings">
                  <Button size="lg" className="group relative px-10 py-7 gradient-purple text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:shadow-[0_20px_40px_rgba(124,77,187,0.3)] transition-all transform hover:-translate-y-1 overflow-hidden">
                    <span className="relative z-10">Explore Openings</span>
                    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                  </Button>
                </a>
                <a href="#testimonials">
                  <Button size="lg" variant="outline" className="px-10 py-7 border-black/70 text-black dark:text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:bg-white/5 transition-all">
                    Our Culture
                  </Button>
                </a>
              </div>
            </div>

            <HeroTeamChatMockup />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section ref={statsRef} className="relative -mt-24 z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card-accent rounded-[3rem] p-8 md:p-12 border-white/5 shadow-[0_32px_64px_rgba(0,0,0,0.4)]">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 md:gap-12">
            {[
              { value: '50+', label: 'Elite Squad' },
              { value: '200+', label: 'Digital Feats' },
              { value: '15+', label: 'Nations' },
              { value: '98%', label: 'Loyalty' },
            ].map((stat) => (
              <div key={stat.label} className="animate-stat text-center group">
                <p className="text-3xl md:text-5xl font-black text-black dark:text-white  mb-2 group-hover:scale-110 transition-transform duration-500">{stat.value}</p>
                <p className="text-[10px] font-black text-black/30 dark:text-white/30 uppercase tracking-[0.3em]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perks */}
      <section id="perks" className="py-24 sm:py-32 mesh-gradient-dark relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-vare-purple-light text-xs font-bold uppercase tracking-widest mb-6">
              <Sparkles className="w-4 h-4 mr-2" /> Global Benefits
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white mb-8 ">
              Why You&apos;ll <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-pink to-vare-purple">Excel Here</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl mx-auto text-lg md:text-xl font-medium">
              We provide the tools, the trust, and the trajectory for you to do the best work of your life.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {perks.map((perk, i) => (
              <div key={i} className="animate-perk glass-card-accent p-10 hover:bg-gray-100 dark:hover:bg-white/[0.08] transition-all duration-700 group rounded-[3rem] border-gray-200 dark:border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-vare-purple/5 blur-2xl -mr-12 -mt-12 group-hover:bg-vare-purple/10 transition-colors" />
                <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-white/5 flex items-center justify-center mb-8 group-hover:bg-vare-purple transition-all duration-500 border border-gray-200 dark:border-white/10">
                  <perk.icon className="h-8 w-8 text-vare-purple-light group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-black text-black dark:text-white mb-4 tracking-tight">{perk.title}</h3>
                <p className="text-black/60 dark:text-white/60 text-base leading-relaxed font-medium">{perk.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="openings" className="py-24 sm:py-32 bg-background relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-24">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-vare-purple-light text-xs font-bold uppercase tracking-widest mb-6">
              <Briefcase className="w-4 h-4 mr-2" /> Open Frontiers
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white mb-8 ">
              Current <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">Openings</span>
            </h2>
          </div>

          {jobs.length === 0 ? (
            <div className="text-center py-24 glass-card rounded-[3rem] border-gray-200 dark:border-white/5 border-dashed border-2">
              <Briefcase className="h-20 w-20 text-black/5 dark:text-white/5 mx-auto mb-8" />
              <h3 className="text-3xl font-black text-black dark:text-white mb-4 tracking-tight">We don&apos;t have any open jobs right now</h3>
              <p className="text-black/30 dark:text-white/30 max-w-md mx-auto mb-12 font-medium uppercase text-xs tracking-widest">Register for the talent pool below</p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto px-10">
                {['Engineering', 'Design', 'Marketing', 'Systems'].map((dept) => (
                  <div key={dept} className="flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-gray-50 dark:bg-white/5 text-sm font-black text-black/60 dark:text-white/60 uppercase  border border-gray-200 dark:border-white/5">
                    <Sparkles className="w-4 h-4 text-vare-purple-light opacity-30" />
                    {dept}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {jobs.map((job) => (
                <div key={job.id} className="animate-job glass-card rounded-[2.5rem] border-gray-200 dark:border-white/5 hover:bg-white/[0.04] transition-all duration-500 overflow-hidden group">
                  <div className="p-8 md:p-12">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-4 flex-wrap">
                          <h3 className="text-2xl md:text-3xl font-black text-black dark:text-white tracking-tight">{job.title}</h3>
                          <Badge className={`${typeColors[job.type] || 'bg-gray-100 dark:bg-white/5 text-black/60 dark:text-white/60'} text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full`}>
                            {job.type}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap gap-6 text-sm font-bold text-black/30 dark:text-white/30 uppercase tracking-widest">
                          <span className="flex items-center gap-2"><Building2 className="h-4 w-4 text-vare-purple-light" />{job.department}</span>
                          <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-blue-400" />{job.location}</span>
                          {job.salary && <span className="flex items-center gap-2"><DollarSign className="h-4 w-4 text-emerald-400" />{job.salary}</span>}
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Button 
                          onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)} 
                          variant="ghost" 
                          size="lg" 
                          className="h-16 w-16 rounded-2xl bg-gray-100 dark:bg-white/5 text-black/70 dark:text-white/65 hover:text-black dark:hover:text-white hover:bg-gray-200 dark:hover:bg-white/10"
                        >
                          {expandedJob === job.id ? <ChevronUp className="h-6 w-6" /> : <ChevronDown className="h-6 w-6" />}
                        </Button>
                        <Button
                          onClick={(e) => handleApply(job, e)}
                          className="h-16 px-10 gradient-purple text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:shadow-[0_20px_40px_rgba(124,77,187,0.3)] transition-all transform hover:-translate-y-1"
                        >
                          Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  {expandedJob === job.id && (
                    <div className="px-8 md:px-12 pb-12 pt-8 border-t border-gray-200 dark:border-white/5 bg-gray-50/50 dark:bg-white/[0.02] animate-in slide-in-from-top-4 duration-500">
                      <div className="grid md:grid-cols-2 gap-10">
                        <div>
                          <h4 className="font-black text-black/80 dark:text-white/80 uppercase text-xs tracking-[0.3em] mb-6">Mission Description</h4>
                          <div className="text-base text-black/70 dark:text-white/65 whitespace-pre-wrap leading-relaxed font-medium bg-gray-50 dark:bg-white/[0.03] rounded-3xl p-8 border border-gray-200 dark:border-white/5">{job.description}</div>
                        </div>
                        <div>
                          <h4 className="font-black text-black/80 dark:text-white/80 uppercase text-xs tracking-[0.3em] mb-6">Requirements</h4>
                          <div className="text-base text-black/70 dark:text-white/65 whitespace-pre-wrap leading-relaxed font-medium bg-gray-50 dark:bg-white/[0.03] rounded-3xl p-8 border border-gray-200 dark:border-white/5">{job.requirements}</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Employee Testimonials */}
      <section id="testimonials" className="py-24 sm:py-32 bg-background relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="testimonials-header text-center mb-20">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-vare-purple-light text-xs font-bold uppercase tracking-widest mb-6">
              <Quote className="w-4 h-4 mr-2" /> Insider Voices
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white mb-8 ">
              Inside the <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple-light to-vare-pink">Vareweb Squad</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl mx-auto text-lg md:text-xl font-medium">
              Real stories from the architects of our digital future.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto ">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="testimonial-card glass-card rounded-[3rem] p-10 hover:bg-white/[0.06] border-gray-200 dark:border-white/5 transition-all duration-700 relative group overflow-hidden shadow-2xl"
              >
                <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br shadow-2xl from-vare-purple/10 to-transparent rounded-br-full" />
                <div className="absolute -top-4 right-10 w-12 h-12 rounded-2xl bg-gradient-to-br  from-vare-purple to-vare-purple-light flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
                  <Quote className="w-6 h-6 text-white" />
                </div>
                <div className="flex gap-1 mb-8 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-vare-purple fill-vare-purple" />
                  ))}
                </div>
                <blockquote className="text-black/60 dark:text-white/60 text-lg leading-[1.6] mb-10 font-medium italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <div className="border-t border-gray-200 dark:border-white/5 pt-8">
                  <p className="font-black text-xl text-black dark:text-white tracking-tight">{testimonial.name}</p>
                  <p className="text-black/60 dark:text-white/60 text-[10px] font-black uppercase tracking-widest mt-1">{testimonial.role}</p>
                  <p className="text-vare-purple-light text-[10px] font-black uppercase tracking-[0.2em] mt-2">{testimonial.tenure}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Life at Vareweb Gallery */}
      <section id="gallery" className="py-24 sm:py-32 mesh-gradient-dark relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="gallery-header text-center mb-20">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-vare-purple-light text-xs font-bold uppercase tracking-widest mb-6">
              <Camera className="w-4 h-4 mr-2" /> Visual Log
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white mb-8  leading-none">
              Life at <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple-light to-vare-pink">Vareweb</span>
            </h2>
            <p className="text-black/60 dark:text-white/60 max-w-2xl mx-auto text-lg md:text-xl font-medium">
              Beyond the code - building culture one moment at a time.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {galleryItems.map((item) => (
              <div
                key={item.title}
                className="gallery-card group relative rounded-[2.5rem] overflow-hidden aspect-[4/3] cursor-pointer glass-card border-black dark:border-white"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-80 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-90`} />
                <div className="absolute inset-0 bg-background/40" />
                <div className="absolute inset-0 flex items-center justify-center opacity-80 group-hover:opacity-0 transition-opacity duration-500">
                  <Camera className="w-16 h-16 text-white" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 p-8">
                    <h3 className="text-2xl font-black text-white mb-3  drop-shadow-2xl">{item.title}</h3>
                    <div className="w-12 h-1 bg-vare-purple mx-auto rounded-full" />
                  </div>
                </div>
                <div className="absolute top-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <Badge className="bg-white/10 text-white/60 border-white/10 text-[10px] uppercase font-black tracking-widest">Team Event</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 sm:py-32 bg-background relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="glass-card-accent rounded-[4rem] p-12 sm:p-24 border border-gray-200 dark:border-white/5 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-vare-purple/10 via-transparent to-vare-pink/5 pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-black/90 dark:text-white/90 text-xs font-bold uppercase tracking-widest mb-10">
                <Target className="w-4 h-4 text-vare-purple" /> Initiate Your Departure
              </div>
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-black dark:text-white mb-10">
                Ready to Join <span className="text-transparent bg-clip-text bg-gradient-to-r from-vare-purple to-vare-pink">The Frontier?</span>
              </h2>
              <p className="text-black/60 dark:text-white/60 text-lg md:text-xl max-w-3xl mx-auto mb-16 font-medium leading-relaxed">
                We are always looking for outlier talent. If you don&apos;t see a perfect match, join our pool for priority notification on future mission-critical roles.
              </p>
              <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
                <Button 
                   onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                   className="group relative px-14 py-7 gradient-purple text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl hover:shadow-[0_20px_60px_rgba(124,77,187,0.4)] transition-all transform hover:-translate-y-2 border border-white/10 overflow-hidden min-w-[280px]"
                >
                  <span className="relative z-10">Explore Roles</span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </Button>
                <Link 
                   href="/contact"
                   className="px-14 py-7 bg-gray-50 dark:bg-white/5 text-black dark:text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl hover:bg-gray-100 dark:hover:bg-white/10 hover:border-gray-300 dark:hover:border-white/20 transition-all border border-gray-300 shadow-2xl dark:border-white/5 flex items-center justify-center gap-4 group min-w-[280px]"
                >
                  General Inquiry <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Apply Modal — custom, fully responsive, multi-step */}
      {showApplyForm && (
        <div className="fixed inset-0 z-[9998] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <div
            ref={backdropRef}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
            onClick={closeModal}
          />

          {/* Modal panel */}
          <div
            ref={modalRef}
            className="relative w-full max-w-5xl z-10 rounded-3xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.7)] border border-white/[0.08]"
            style={{ background: 'linear-gradient(160deg,#0d0820 0%,#130a28 60%,#0a0612 100%)' }}
          >
            {/* Ambient orbs — purely decorative */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full opacity-25" style={{ background: 'radial-gradient(circle,#7c4dbb,transparent 70%)', filter: 'blur(60px)' }} />
              <div className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full opacity-20" style={{ background: 'radial-gradient(circle,#ec4899,transparent 70%)', filter: 'blur(50px)' }} />
            </div>

            {/* ── Header ── */}
            <div className="relative px-6 pt-6 pb-5 border-b border-white/[0.07]">
              {/* Close */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/[0.08] hover:bg-white/[0.14] flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>

              {/* Job info */}
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="px-2.5 py-0.5 rounded-full bg-white/[0.07] border border-white/[0.08] text-white/60 text-[10px] font-black uppercase tracking-widest">{selectedJob?.department}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${typeColors[selectedJob?.type ?? ''] || 'bg-white/[0.07] text-white/60 border-white/[0.08]'}`}>{selectedJob?.type}</span>
              </div>
              <h2 className="text-xl font-black text-white leading-tight pr-10">{selectedJob?.title}</h2>
              <p className="text-white/40 text-xs font-medium mt-1 flex items-center gap-1.5">
                <MapPin className="w-3 h-3" /> {selectedJob?.location}
              </p>

              {/* Step progress */}
              <div className="flex items-center gap-2 mt-5">
                {[
                  { n: 1, label: 'Info' },
                  { n: 2, label: 'Journey' },
                  { n: 3, label: 'Pitch' },
                ].map(({ n, label }, idx) => (
                  <div key={n} className="flex items-center gap-2">
                    <div className="flex flex-col items-center gap-1">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-black transition-all duration-500 ${
                        n < step  ? 'bg-emerald-400 text-black shadow-[0_0_12px_rgba(52,211,153,0.5)]' :
                        n === step ? 'bg-vare-purple text-white shadow-[0_0_16px_rgba(124,77,187,0.6)] ring-2 ring-vare-purple/30' :
                                     'bg-white/[0.07] text-white/30'
                      }`}>
                        {n < step ? '✓' : n}
                      </div>
                      <span className={`text-[9px] font-black uppercase tracking-widest transition-colors ${n === step ? 'text-vare-purple-light' : 'text-white/20'}`}>{label}</span>
                    </div>
                    {idx < 2 && (
                      <div className={`h-px w-10 mb-4 transition-all duration-700 ${n < step ? 'bg-emerald-400' : 'bg-white/[0.07]'}`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* ── Form body ── */}
            <form onSubmit={handleSubmitApplication}>
              <div className="px-6 py-5 space-y-4">

                {/* STEP 1 — Personal Info */}
                {step === 1 && (
                  <>
                    <p className="text-white/50 text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2 mb-2">
                      <User className="w-3.5 h-3.5 text-vare-purple-light" /> Personal Information
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label className="text-white/60 text-xs">Full Name <span className="text-vare-pink">*</span></Label>
                        <Input {...nameField.inputProps} placeholder="John Doe"
                          className="bg-white/[0.05] border-white/[0.08] text-white placeholder:text-white/20 focus:border-vare-purple/60 focus:bg-white/[0.07] transition-all h-10 text-sm rounded-xl" />
                        <FieldMessage field={nameField} onDark />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-white/60 text-xs">Email <span className="text-vare-pink">*</span></Label>
                        <Input {...emailField.inputProps} placeholder="you@example.com"
                          className="bg-white/[0.05] border-white/[0.08] text-white placeholder:text-white/20 focus:border-vare-purple/60 focus:bg-white/[0.07] transition-all h-10 text-sm rounded-xl" />
                        <FieldMessage field={emailField} onDark />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-white/60 text-xs">Phone <span className="text-vare-pink">*</span></Label>
                        <Input {...phoneField.inputProps} placeholder="(214) 234-5678"
                          className="bg-white/[0.05] border-white/[0.08] text-white placeholder:text-white/20 focus:border-vare-purple/60 focus:bg-white/[0.07] transition-all h-10 text-sm rounded-xl" />
                        <FieldMessage field={phoneField} onDark />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-white/60 text-xs">LinkedIn URL</Label>
                        <Input value={form.linkedinUrl} onChange={(e) => setForm(p => ({ ...p, linkedinUrl: e.target.value }))} placeholder="linkedin.com/in/you"
                          className="bg-white/[0.05] border-white/[0.08] text-white placeholder:text-white/20 focus:border-vare-purple/60 focus:bg-white/[0.07] transition-all h-10 text-sm rounded-xl" />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-white/60 text-xs">Portfolio / Website</Label>
                      <Input value={form.portfolioUrl} onChange={(e) => setForm(p => ({ ...p, portfolioUrl: e.target.value }))} placeholder="https://yourportfolio.com"
                        className="bg-white/[0.05] border-white/[0.08] text-white placeholder:text-white/20 focus:border-vare-purple/60 focus:bg-white/[0.07] transition-all h-10 text-sm rounded-xl" />
                    </div>
                  </>
                )}

                {/* STEP 2 — Experience & Education */}
                {step === 2 && (
                  <>
                    <p className="text-white/50 text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2 mb-2">
                      <Briefcase className="w-3.5 h-3.5 text-vare-purple-light" /> Your Journey
                    </p>
                    <div className="space-y-1.5">
                      <Label className="text-white/60 text-xs">Work Experience <span className="text-vare-pink">*</span></Label>
                      <Textarea required rows={4} value={form.experience} onChange={(e) => setForm(p => ({ ...p, experience: e.target.value }))} placeholder="Describe your relevant work experience..."
                        className="bg-white/[0.05] border-white/[0.08] text-white placeholder:text-white/20 focus:border-vare-purple/60 focus:bg-white/[0.07] transition-all text-sm rounded-xl resize-none" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-white/60 text-xs">Education <span className="text-vare-pink">*</span></Label>
                      <Textarea required rows={3} value={form.education} onChange={(e) => setForm(p => ({ ...p, education: e.target.value }))} placeholder="Your educational background..."
                        className="bg-white/[0.05] border-white/[0.08] text-white placeholder:text-white/20 focus:border-vare-purple/60 focus:bg-white/[0.07] transition-all text-sm rounded-xl resize-none" />
                    </div>
                  </>
                )}

                {/* STEP 3 — Skills & Cover Letter */}
                {step === 3 && (
                  <>
                    <p className="text-white/50 text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2 mb-2">
                      <Zap className="w-3.5 h-3.5 text-vare-purple-light" /> Make Your Case
                    </p>
                    <div className="space-y-1.5">
                      <Label className="text-white/60 text-xs">Skills <span className="text-vare-pink">*</span></Label>
                      <Input required value={form.skills} onChange={(e) => setForm(p => ({ ...p, skills: e.target.value }))} placeholder="React, Node.js, TypeScript, UI/UX…"
                        className="bg-white/[0.05] border-white/[0.08] text-white placeholder:text-white/20 focus:border-vare-purple/60 focus:bg-white/[0.07] transition-all h-10 text-sm rounded-xl" />
                      <p className="text-[10px] text-white/25">Separate with commas</p>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-white/60 text-xs">Cover Letter</Label>
                      <Textarea rows={5} value={form.coverLetter} onChange={(e) => setForm(p => ({ ...p, coverLetter: e.target.value }))} placeholder="Tell us why you're the one for this role…"
                        className="bg-white/[0.05] border-white/[0.08] text-white placeholder:text-white/20 focus:border-vare-purple/60 focus:bg-white/[0.07] transition-all text-sm rounded-xl resize-none" />
                    </div>
                  </>
                )}
              </div>

              {/* ── Footer buttons ── */}
              <div className="px-6 pb-6 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={step === 1 ? closeModal : () => setStep(s => s - 1)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/[0.08] text-white/50 hover:text-white hover:border-white/20 text-xs font-black uppercase tracking-widest transition-all"
                >
                  {step === 1 ? 'Cancel' : '← Back'}
                </button>

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (step === 1 && !validateFields(nameField, emailField, phoneField)) return
                      setStep(s => s + 1)
                    }}
                    className="flex items-center gap-2 px-7 py-2.5 rounded-xl text-white font-black text-xs uppercase tracking-widest transition-all hover:shadow-[0_0_24px_rgba(124,77,187,0.5)] hover:-translate-y-0.5"
                    style={{ background: 'linear-gradient(135deg,#7c4dbb,#a855f7,#ec4899)' }}
                  >
                    Next <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex items-center gap-2 px-7 py-2.5 rounded-xl text-white font-black text-xs uppercase tracking-widest transition-all disabled:opacity-60 hover:shadow-[0_0_24px_rgba(124,77,187,0.5)] hover:-translate-y-0.5"
                    style={{ background: 'linear-gradient(135deg,#7c4dbb,#a855f7,#ec4899)' }}
                  >
                    {submitting ? (
                      <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Launching…</>
                    ) : (
                      <><Send className="w-3.5 h-3.5" /> Submit Application</>
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}

    </>
  )
}
