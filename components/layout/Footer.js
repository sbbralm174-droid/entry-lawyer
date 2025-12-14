'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Facebook, Linkedin, Twitter, Instagram, Scale, ChevronUp } from 'lucide-react'
import config from '@/lib/config'

const footerLinks = {
  'Practice Areas': [
    { name: 'Criminal Law', href: '/practice-areas/criminal-law' },
    { name: 'Family Law', href: '/practice-areas/family-law' },
    { name: 'Civil Litigation', href: '/practice-areas/civil-litigation' },
    { name: 'Property Law', href: '/practice-areas/property-law' },
    { name: 'Legal Documentation', href: '/practice-areas/documentation' },
  ],
  'Quick Links': [
    { name: 'Home', href: '/' },
    { name: 'About Me', href: '/about' },
    { name: 'Practice Areas', href: '/practice-areas' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms of Service', href: '/terms' },
  ],
  'Resources': [
    { name: 'Legal Tips', href: '/blog/category/legal-tips' },
    { name: 'Case Studies', href: '/blog/category/case-studies' },
    { name: 'FAQs', href: '/faq' },
    { name: 'Client Portal', href: '/client-portal' },
    { name: 'Downloads', href: '/downloads' },
  ],
}

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: config.social.facebook },
  { name: 'LinkedIn', icon: Linkedin, href: config.social.linkedin },
  { name: 'Twitter', icon: Twitter, href: config.social.twitter },
  { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/carterlaw' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [showBackToTop, setShowBackToTop] = useState(false)

  // Show/hide back to top button based on scroll
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => {
      setShowBackToTop(window.scrollY > 300)
    })
  }

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    // Handle newsletter subscription
    console.log('Newsletter subscription:', email)
    alert('Thank you for subscribing to our newsletter!')
    setEmail('')
  }

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <footer className="bg-gray-900 text-gray-300 relative">
      {/* Main Footer */}
      <div className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <Link href="/" className="flex items-center space-x-3 mb-6 group">
                <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center group-hover:bg-primary-700 transition-colors">
                  <Scale className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="font-serif font-bold text-xl text-white">
                    {config.lawyer.name}
                  </h2>
                  <p className="text-sm text-gray-400">
                    {config.lawyer.title}
                  </p>
                </div>
              </Link>
              
              <p className="mb-6 text-gray-400">
                Providing expert legal representation with integrity, dedication, 
                and personalized attention for over 15 years.
              </p>
              
              <div className="flex space-x-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-gray-800 hover:bg-primary-600 rounded-full flex items-center justify-center transition-colors duration-300 transform hover:-translate-y-1"
                      aria-label={social.name}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  )
                })}
              </div>
            </div>

            {/* Practice Areas Column */}
            <div>
              <h3 className="font-serif text-lg font-semibold text-white mb-6">Practice Areas</h3>
              <ul className="space-y-3">
                {footerLinks['Practice Areas'].map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-primary-400 transition-colors flex items-center gap-2 group"
                    >
                      <div className="w-1 h-1 bg-primary-500 rounded-full group-hover:w-2 group-hover:h-2 transition-all" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links Column */}
            <div>
              <h3 className="font-serif text-lg font-semibold text-white mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {footerLinks['Quick Links'].map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-primary-400 transition-colors flex items-center gap-2 group"
                    >
                      <div className="w-1 h-1 bg-primary-500 rounded-full group-hover:w-2 group-hover:h-2 transition-all" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info Column */}
            <div>
              <h3 className="font-serif text-lg font-semibold text-white mb-6">Contact Info</h3>
              <ul className="space-y-4">
                <li>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary-400" />
                    </div>
                    <div>
                      <p className="font-medium text-white">Emergency Line</p>
                      <a
                        href={`tel:${config.contact.phone}`}
                        className="text-primary-400 hover:text-primary-300 transition-colors hover:underline"
                      >
                        {config.contact.phoneFormatted}
                      </a>
                      <p className="text-sm text-gray-400 mt-1">Available 24/7</p>
                    </div>
                  </div>
                </li>

                <li>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary-400" />
                    </div>
                    <div>
                      <p className="font-medium text-white">Email</p>
                      <a
                        href={`mailto:${config.contact.email}`}
                        className="text-primary-400 hover:text-primary-300 transition-colors hover:underline"
                      >
                        {config.contact.email}
                      </a>
                    </div>
                  </div>
                </li>

                <li>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary-400" />
                    </div>
                    <div>
                      <p className="font-medium text-white">Office Location</p>
                      <p className="text-gray-400">{config.contact.address}</p>
                    </div>
                  </div>
                </li>

                <li>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0">
                      <Clock className="w-5 h-5 text-primary-400" />
                    </div>
                    <div>
                      <p className="font-medium text-white">Office Hours</p>
                      <p className="text-gray-400">{config.contact.officeHours}</p>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter Subscription */}
          <div className="mt-12 pt-12 border-t border-gray-800">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-serif text-xl font-semibold text-white mb-2">
                  Stay Updated with Legal Insights
                </h3>
                <p className="text-gray-400">
                  Subscribe to our newsletter for legal tips, case updates, and important information.
                </p>
              </div>
              
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="flex-grow px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
                <button
                  type="submit"
                  className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-950 py-6">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-gray-400">
                © {new Date().getFullYear()} {config.site.name}. All rights reserved.
              </p>
              <p className="text-sm text-gray-500 mt-1">
                {config.lawyer.name} - {config.lawyer.barNumber}
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
              <Link href="/privacy-policy" className="hover:text-primary-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-primary-400 transition-colors">
                Terms of Service
              </Link>
              <Link href="/disclaimer" className="hover:text-primary-400 transition-colors">
                Disclaimer
              </Link>
              <Link href="/sitemap" className="hover:text-primary-400 transition-colors">
                Sitemap
            </Link>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-sm text-gray-500">
                Member of: {config.lawyer.barAssociations?.join(', ')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Buttons */}
      
      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${config.contact.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 group"
        aria-label="Chat on WhatsApp"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.645.074-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
        </svg>
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-green-600 text-white text-sm font-semibold py-2 px-3 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat on WhatsApp
        </span>
      </a>

      {/* Emergency Call Button */}
      <a
        href={`tel:${config.contact.phone}`}
        className="fixed bottom-24 right-6 z-40 bg-red-600 hover:bg-red-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 group"
        aria-label="Emergency Call"
      >
        <Phone className="w-6 h-6" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-red-600 text-white text-sm font-semibold py-2 px-3 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Emergency Call
        </span>
      </a>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-36 right-6 z-40 bg-primary-600 hover:bg-primary-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 group ${
          showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
        aria-label="Back to top"
      >
        <ChevronUp className="w-6 h-6" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-primary-600 text-white text-sm font-semibold py-2 px-3 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Back to Top
        </span>
      </button>
    </footer>
  )
}