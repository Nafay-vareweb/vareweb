'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Mail, Instagram, Linkedin, Facebook, X, Send, Phone, MapPin } from 'lucide-react'
/* import { SiPinterest } from 'react-icons/si' */
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

import { toast } from 'sonner'
import dynamic from 'next/dynamic'

const ParticleBackground = dynamic(() => import('./ParticleBackground'), { ssr: false })

export default function Footer() {
  const pathname = usePathname()
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  if (pathname?.startsWith('/admin')) {
    return null
  }

  const contactDetails = [
    { icon: Mail, label: 'Email', value: 'contact@vareweb.com', href: 'mailto:contact@vareweb.com' },
    { icon: Phone, label: 'Phone', value: '+1 659 200 6383', href: 'tel:+16592006383' },
    { icon: MapPin, label: 'Address', value: '5400 Preston Oaks Rd, Dallas, TX 75254, USA', href: 'https://maps.app.goo.gl/VWgp48NrKJArhH6i7' },
  ]

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) {
      toast.error('Please enter your email')
      return
    }

    setIsLoading(true)
    try {
      // Add your newsletter subscription API call here
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      if (response.ok) {
        toast.success('Successfully subscribed to our newsletter!')
        setEmail('')
      } else {
        toast.error('Failed to subscribe. Please try again.')
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const footerLinks = {
    about: [
      { label: 'Who We Are', href: '/about' },
      { label: 'Our Mission', href: '/about#mission' },
      { label: 'Leadership', href: '/pricing' },
      { label: 'Join Our Team', href: '/careers' },
      { label: 'Press & Media', href: '/blog' },
    ],
    technology: [
      { label: 'What We Build', href: '/services' },
      { label: 'Success Stories', href: '/portfolio' },
      { label: 'Innovation Lab', href: '/newsletter' },
    ],
    contact: [
      { label: 'Support Center', href: '/contact' },
      { label: 'Legal & Privacy', href: '/privacy' },
      { label: 'User Terms', href: '/terms' },
    ],
  }

  return (
    <footer className="relative bg-gray-50 dark:bg-[#0a0612] text-gray-900 dark:text-white border-t border-gray-200 dark:border-white/[0.08] font-sans overflow-hidden">
      {/* Blinking White Particles */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <ParticleBackground
          count={30}
          opacity={{ min: 0.5 , max: 1 }}
          connectLines={false}
          theme="light"
          color="#633585"
          zIndex={0}
        />
      </div>
      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 sm:gap-8 pb-8 border-b border-gray-200 dark:border-white/[0.08]">
          {/* Brand Section */}
          <div className="flex items-center gap-3">
          <a href="/">
            <Image
              src="/logo.png"
              alt="VareWeb Logo"
              width={48}
              height={48}
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
            />
            </a>
            
            <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#6B2D71] ">
              <a href="/">
              VAREWEB
              </a>
            </div>
          </div>

          {/* Tagline Section */}
          <div className="lg:text-right">
            <p className="text-base sm:text-lg lg:text-xl font-black text-[#6B2D71] max-w-md tracking-tight">
              TURNING DIGITAL DREAMS INTO REALITY
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div className="py-8 sm:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12 border-b border-gray-200 dark:border-white/[0.08]">
          {/* Newsletter & Contact Section */}
          <div className="lg:col-span-1 flex flex-col gap-8">
            {/* Newsletter */}
            <div>
              <h3 className="text-xs sm:text-sm font-bold tracking-wide mb-4 text-gray-900 dark:text-white">
                Subscribe to our newsletter
              </h3>
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-3">
                <div className="relative">
                  <Input
                    type="email"
                    placeholder="Email*"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                    className="bg-white text-black placeholder-gray-500 border-0 rounded-full pl-4 pr-12 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 disabled:opacity-50"
                  >
                    <Send size={18} />
                  </button>
                </div>
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  By subscribing you agree to our{' '}
                  <Link href="/privacy" className="underline hover:text-gray-500 dark:hover:text-gray-300">
                    privacy policy
                  </Link>
                  {' '}and it's terms.
                </p>
              </form>
            </div>

            {/* Contact Details */}
            <div className="pt-4 border-t border-gray-200 dark:border-white/[0.08]">
              <h3 className="text-xs sm:text-sm font-bold tracking-wide mb-6 text-gray-900 dark:text-white">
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
                      <Icon size={18} className="text-[#6B2D71] mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="text-xs text-gray-400 dark:text-gray-500">{contact.label}</p>
                        <p className="text-xs sm:text-sm font-semibold text-[#6B2D71] hover:text-[#3A1A70] transition-colors break-words">
                          {contact.value}
                        </p>
                      </div>
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Links Section */}
          <div className="sm:col-span-1 lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8">
            {/* Column 1 - About */}
            <div>
              <h3 className="text-xs sm:text-sm font-bold tracking-wide mb-4 border-b border-gray-200 dark:border-white/[0.08] pb-3 text-gray-900 dark:text-white">
                WHO WE ARE
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                {footerLinks.about.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs sm:text-sm text-gray-600 dark:text-white/60 hover:text-[#6B2D71] transition-colors"
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2 - Tech & Projects */}
            <div>
              <h3 className="text-xs sm:text-sm font-bold tracking-wide mb-4 border-b border-gray-200 dark:border-white/[0.08] pb-3 text-gray-900 dark:text-white">
                OUR WORK
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                {footerLinks.technology.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs sm:text-sm text-gray-600 dark:text-white/60 hover:text-[#6B2D71] transition-colors"
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 - Connect */}
            <div>
              <h3 className="text-xs sm:text-sm font-bold tracking-wide mb-4 border-b border-gray-200 dark:border-white/[0.08] pb-3 text-gray-900 dark:text-white">
                CONNECT
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                {footerLinks.contact.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs sm:text-sm text-gray-600 dark:text-white/60 hover:text-[#6B2D71] transition-colors"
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
          <div className="text-xs text-gray-400 dark:text-gray-500">
            © VareWeb {new Date().getFullYear()}
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 sm:gap-6">
            <a
              href="https://instagram.com/vareweb"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 dark:text-gray-500 hover:text-[#6B2D71] transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://linkedin.com/company/vareweb"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 dark:text-gray-500 hover:text-[#6B2D71] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://facebook.com/vareweb"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 dark:text-gray-500 hover:text-[#6B2D71] transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={20} />
            </a>
            <a
              href="https://twitter.com/vareweb"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 dark:text-gray-500 hover:text-[#6B2D71] transition-colors"
              aria-label="X/Twitter"
            >
              <X size={20} />
            </a>
            <a
              href="https://pinterest.com/vareweb"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 dark:text-gray-500 hover:text-[#6B2D71] transition-colors"
              aria-label="Pinterest"
            >
           {/*    <SiPinterest size={20} /> */}
            </a>
          </div>

          {/* Website By */}
          <div className="text-xs text-gray-400 dark:text-gray-500">
            Website by <a href="/" className="text-[#6B2D71] hover:underline">VareWeb</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
