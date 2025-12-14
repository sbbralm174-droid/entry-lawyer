'use client'

import { motion } from 'framer-motion'
import { Phone, Calendar, MessageSquare } from 'lucide-react'
import Link from 'next/link'
import config from '@/lib/config'

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900" />
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5" />
      
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="heading-1 mb-6">
              Expert <span className="text-primary-700 dark:text-primary-400">Legal</span> Representation
              <span className="block text-accent-600 dark:text-accent-500">You Can Trust</span>
            </h1>
            
            <p className="body-text text-lg mb-8 max-w-2xl">
              With over 15 years of experience in criminal defense, family law, and civil litigation, 
              I provide personalized legal solutions tailored to your unique situation. 
              Your rights deserve the strongest possible defense.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href={`tel:${config.contact.phone}`}
                className="btn-primary inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              
              <Link
                href="/contact"
                className="btn-secondary inline-flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                Book Consultation
              </Link>
              
              <a
                href={`https://wa.me/${config.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-5 h-5" />
                WhatsApp
              </a>
            </div>
            
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-gray-600 dark:text-gray-400">Available 24/7</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full" />
                <span className="text-gray-600 dark:text-gray-400">Free Initial Consultation</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/5] bg-gradient-to-br from-primary-600 to-primary-800" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent-500/10 rounded-full" />
              <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-primary-500/10 rounded-full" />
              
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                  <h3 className="font-serif text-xl font-bold mb-2">Need Immediate Help?</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    Emergency legal situations require immediate attention.
                  </p>
                  <a
                    href={`tel:${config.contact.phone}`}
                    className="inline-flex items-center gap-2 text-primary-700 dark:text-primary-400 font-semibold hover:underline"
                  >
                    <Phone className="w-5 h-5" />
                    Emergency Contact: {config.contact.phoneFormatted}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}