'use client'

import { useState } from 'react'
import { Phone, Mail, MessageSquare, Calendar } from 'lucide-react'
import Link from 'next/link'
import config from '@/lib/config'

export default function ContactCTA() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle newsletter subscription
    console.log('Subscribed:', email)
    setEmail('')
    alert('Thank you for subscribing!')
  }

  return (
    <section className="section-padding bg-primary-700 dark:bg-primary-900">
      <div className="container-custom">
        <div className="text-center text-white mb-12">
          <h2 className="heading-2 mb-4">Ready to Discuss Your Case?</h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Contact me today for a confidential consultation. Let's work together 
            to protect your rights and achieve the best possible outcome.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <a
            href={`tel:${config.contact.phone}`}
            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl p-6 text-center transition-all duration-300 group"
          >
            <div className="inline-flex p-3 bg-white/20 rounded-full mb-4 group-hover:scale-110 transition-transform">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Call Now</h3>
            <p className="text-white/80">{config.contact.phoneFormatted}</p>
          </a>
          
          <a
            href={`https://wa.me/${config.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl p-6 text-center transition-all duration-300 group"
          >
            <div className="inline-flex p-3 bg-white/20 rounded-full mb-4 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg mb-2">WhatsApp</h3>
            <p className="text-white/80">Quick Response</p>
          </a>
          
          <Link
            href="/contact"
            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl p-6 text-center transition-all duration-300 group"
          >
            <div className="inline-flex p-3 bg-white/20 rounded-full mb-4 group-hover:scale-110 transition-transform">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Email</h3>
            <p className="text-white/80">{config.contact.email}</p>
          </Link>
          
          <Link
            href="/contact"
            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl p-6 text-center transition-all duration-300 group"
          >
            <div className="inline-flex p-3 bg-white/20 rounded-full mb-4 group-hover:scale-110 transition-transform">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Book Online</h3>
            <p className="text-white/80">Schedule Consultation</p>
          </Link>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-2xl max-w-4xl mx-auto">
          <h3 className="heading-3 text-center mb-6">Schedule Your Free Consultation</h3>
          <form className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
              <select className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option value="">Select Practice Area</option>
                <option value="criminal">Criminal Law</option>
                <option value="family">Family Law</option>
                <option value="civil">Civil Litigation</option>
                <option value="property">Property Law</option>
                <option value="documentation">Legal Documentation</option>
                <option value="other">Other</option>
              </select>
            </div>
            <textarea
              placeholder="Brief description of your legal matter..."
              rows="4"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
            <button
              type="submit"
              className="btn-primary w-full"
            >
              Request Free Consultation
            </button>
            <p className="text-center text-sm text-gray-600 dark:text-gray-400">
              Your information is confidential and protected by attorney-client privilege.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}