'use client'

import { useState, useEffect } from 'react'
import { useIsClient } from '@/hooks/useStoredValue'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Mail, Instagram, Linkedin, Facebook, X, Send, Phone, MapPin } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'
import { submitNewsletterForm } from '@/lib/formHandlers'
import { fbqTrack } from '@/lib/fbpixel'
import { BRAND_IMAGES } from '@/lib/brandImages'
import { useEmailField, validateFields } from '@/hooks/useContactFields'
import { FieldMessage } from '@/components/forms/FieldMessage'

export default function Footer() {
  const pathname = usePathname()
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const emailField = useEmailField(email, setEmail, { required: true })
  const mounted = useIsClient();

  if (pathname?.startsWith('/admin') || pathname?.startsWith('/portal') || pathname?.startsWith('/client-portal')) {
    return null
  }

  const contactDetails = [
    { icon: Mail, label: 'Email', value: 'contact@vareweb.com', href: 'mailto:contact@vareweb.com' },
    { icon: Phone, label: 'Phone', value: '+1 (469) 466-6031', href: 'tel:+14694666031' },
    { icon: Phone, label: 'Phone 2', value: '+1 (442) 233-6044', href: 'tel:+14422336044' },
    { icon: MapPin, label: 'Address', value: '5400 Preston Oaks Rd, Dallas, TX 75254, USA', href: 'https://maps.app.goo.gl/VWgp48NrKJArhH6i7' },
  ]

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateFields(emailField)) return
    setIsLoading(true)
    const result = await submitNewsletterForm({ email })
    if (result.ok) {
      toast.success('Successfully subscribed to our newsletter!')
      fbqTrack('Subscribe', { content_name: 'Newsletter Signup' }, result.eventId)
      setEmail('')
    } else {
      toast.error(result.error ?? 'Failed to subscribe. Please try again.')
    }
    setIsLoading(false)
  }

  const footerLinks = {
    about: [
      { label: 'About Us', href: '/about' },
      { label: 'Join Our Team', href: '/careers' },
      { label: 'Press & Media', href: '/blogs' },
       { label: 'What Clients Say', href: '/#client-reviews' },
    ],
    technology: [
      { label: 'What We Build', href: '/services' },
      { label: 'Success Stories', href: '/portfolio' },
      { label: 'Game Studio', href: '/services/game-development' },
      { label: 'Innovation Lab', href: '/newsletter' },
    ],
    contact: [
      { label: 'Support Center', href: '/contact' },
      { label: 'Legal & Privacy', href: '/privacy' },
      { label: 'User Terms', href: '/terms' },
    ],
  }

  return (
    <footer
      className="relative text-white overflow-hidden font-sans"
      style={{ background: 'linear-gradient(135deg,#0a0612 0%,#1a0a30 40%,#2a1050 70%,#0f0820 100%)' }}
    >
      {/* Background: glowing orbs + twinkling stars */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <div
          className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle,#7c4dbb 0%,transparent 70%)', filter: 'blur(80px)', animation: 'float-slow 12s ease-in-out infinite' }}
        />
        <div
          className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle,#ec4899 0%,transparent 70%)', filter: 'blur(80px)', animation: 'float-slow 15s ease-in-out infinite 3s' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle,#a855f7 0%,transparent 70%)', filter: 'blur(120px)' }}
        />
        {mounted && Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: `${(i * 37 + 13) % 100}%`,
              top: `${(i * 53 + 7) % 100}%`,
              width: `${1 + (i % 3)}px`,
              height: `${1 + (i % 3)}px`,
              opacity: 0.15 + (i % 4) * 0.1,
              animation: `star-twinkle ${1.5 + (i % 3) * 0.7}s ease-in-out infinite`,
              animationDelay: `${(i * 0.17) % 3}s`,
            }}
          />
        ))}
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">

        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 sm:gap-8 pb-8 border-b border-white/[0.1]">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <a href="/">
              <Image
                src={BRAND_IMAGES.hoverLogo}
                alt="Vareweb"
                width={60}
                height={60}
                style={{ width: 'auto', height: 'auto' }}
                className="object-cover"
                priority
              />
            </a>
            <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-white">
              <a href="/">Vareweb</a>
            </div>
          </div>

          {/* Tagline */}
          <div className="lg:text-right">
            <p
              className="text-base sm:text-lg lg:text-xl font-black max-w-md tracking-tight"
              style={{
                background: 'linear-gradient(135deg,#a855f7,#ec4899,#f59e0b)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              TURNING DIGITAL DREAMS INTO REALITY
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div className="py-8 sm:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12 border-b border-white/[0.1]">

          {/* Newsletter & Contact */}
          <div className="lg:col-span-1 flex flex-col gap-8">
            {/* Newsletter */}
            <div>
              <h3 className="text-xs sm:text-sm font-bold tracking-wide mb-4 text-white/80 uppercase">
                Subscribe to our newsletter
              </h3>
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-3">
                <div className="relative">
                  <Input
                    {...emailField.inputProps}
                    placeholder="Email*"
                    disabled={isLoading}
                    className="text-white placeholder-white/40 border border-white/20 rounded-full pl-4 pr-12 py-2 text-sm"
                    style={{ background: 'rgba(255,255,255,0.08)' }}
                  />
                  <button
                    type="submit"
                    disabled={isLoading}
                    aria-label="Subscribe"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 text-white/80 hover:text-white disabled:opacity-40 transition-colors"
                  >
                    <Send size={16} />
                  </button>
                </div>
                <FieldMessage field={emailField} onDark className="-mt-1.5 ml-4" />
                <p className="text-xs text-white/80">
                  By subscribing you agree to our{' '}
                  <Link href="/privacy" className="underline hover:text-white/70 transition-colors">
                    privacy policy
                  </Link>
                  {' '}and it&apos;s terms.
                </p>
              </form>
            </div>

            {/* Contact Details */}
            <div className="pt-4 border-t border-white/[0.1]">
              <h3 className="text-xs sm:text-sm font-bold tracking-wide mb-6 text-white/80 uppercase">
                Contact Details
              </h3>
              <div className="space-y-4">
                {contactDetails.map((contact) => {
                  const Icon = contact.icon
                  return (
                    <a
                      key={contact.label}
                      href={contact.href}
                      target={contact.label === 'Address' ? '_blank' : undefined}
                      rel={contact.label === 'Address' ? 'noopener noreferrer' : undefined}
                      className="flex items-start gap-3 hover:opacity-80 transition-opacity group"
                    >
                      <Icon size={16} className="text-purple-400 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="text-[11px] text-white">{contact.label}</p>
                        <p className="text-xs sm:text-sm font-semibold text-purple-300 hover:text-purple-200 transition-colors break-words">
                          {contact.value}
                        </p>
                      </div>
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div className="sm:col-span-1 lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8">
            {/* WHO WE ARE */}
            <div>
              <h3 className="text-[10px] sm:text-xs font-bold tracking-widest mb-4 border-b border-white/[0.1] pb-3 text-white/80 uppercase">
                Who We Are
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                {footerLinks.about.map((link) => {
                  const isSectionLink = link.href.startsWith('/#')
                  const sectionId = isSectionLink ? link.href.slice(2) : null
                  return (
                    <li key={link.label}>
                      <Link
                        href={isSectionLink ? '/' : link.href}
                        onClick={
                          isSectionLink
                            ? (e) => {
                                if (pathname === '/') {
                                  e.preventDefault()
                                  document.getElementById(sectionId!)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                                } else {
                                  sessionStorage.setItem('scrollTarget', sectionId!)
                                }
                              }
                            : undefined
                        }
                        className="text-xs sm:text-sm text-white/80 hover:text-purple-300 transition-colors"
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                      >
                        {link.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* OUR WORK */}
            <div>
              <h3 className="text-[10px] sm:text-xs font-bold tracking-widest mb-4 border-b border-white/[0.1] pb-3 text-white/80 uppercase">
                Our Work
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                {footerLinks.technology.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs sm:text-sm text-white/80 hover:text-purple-300 transition-colors"
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* CONNECT */}
            <div>
              <h3 className="text-[10px] sm:text-xs font-bold tracking-widest mb-4 border-b border-white/[0.1] pb-3 text-white/80 uppercase">
                Connect
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                {footerLinks.contact.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs sm:text-sm text-white/80 hover:text-purple-300 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="py-6 sm:py-8 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6">
          {/* Copyright */}
          <div className="text-xs text-white">
            &copy; Vareweb {new Date().getFullYear()}. All rights reserved.
          </div>

          {/* Social Icons */}
          <div className="flex gap-5 sm:gap-6">
            {[
              { href: 'https://instagram.com/Vareweb', icon: Instagram, label: 'Instagram' },
              { href: 'https://linkedin.com/company/Vareweb', icon: Linkedin, label: 'LinkedIn' },
              { href: 'https://facebook.com/Vareweb', icon: Facebook, label: 'Facebook' },
              { href: 'https://twitter.com/Vareweb', icon: X, label: 'X/Twitter' },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-white/80 hover:text-purple-300 transition-colors hover:scale-110 transform duration-200"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>

          {/* Website By */}
          <div className="text-xs text-white">
            Website by{' '}
            <a href="/" className="text-purple-600 font-bold hover:text-purple-300 hover:underline transition-colors">
              Vareweb
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
