'use client'

import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

const faqs = [
  {
    question: 'How much do your legal services cost?',
    answer: 'I offer transparent, competitive pricing. Most cases start with a free initial consultation. After evaluating your case, I provide clear fee structures including hourly rates, flat fees for specific services, or contingency fees where appropriate. All costs are discussed upfront with no hidden fees.',
    category: 'general',
  },
  {
    question: 'Do you offer free consultations?',
    answer: 'Yes, I offer free 30-minute initial consultations for all new clients. This allows us to discuss your legal matter, evaluate your case, and determine how I can help you. During this consultation, I will provide preliminary advice and outline potential strategies.',
    category: 'general',
  },
  {
    question: 'How long does a typical case take?',
    answer: 'Case duration varies significantly based on complexity, court schedules, and whether settlement is possible. Simple matters may resolve in weeks, while complex litigation can take months or years. I provide realistic timelines during our initial consultation and keep you updated throughout the process.',
    category: 'general',
  },
  {
    question: 'What should I bring to my first meeting?',
    answer: 'Bring any relevant documents related to your case (contracts, court papers, correspondence, photos, etc.), identification, and a list of questions. If you have a specific legal document or issue, bring that as well. The more information you provide, the better I can assess your situation.',
    category: 'preparation',
  },
  {
    question: 'Will you handle my case personally?',
    answer: 'As an independent practitioner, I handle every case personally. You will work directly with me throughout your legal matter, ensuring consistent communication and dedicated attention. I do not delegate client work to junior attorneys or paralegals.',
    category: 'process',
  },
  {
    question: 'Do you handle emergency legal matters?',
    answer: 'Yes, I provide 24/7 emergency legal services for urgent matters such as arrests, restraining orders, and immediate injunctions. Call my emergency line for immediate assistance outside regular office hours.',
    category: 'emergency',
  },
  {
    question: 'What areas of law do you specialize in?',
    answer: 'My primary practice areas include Criminal Defense, Family Law, Civil Litigation, Property Law, and Legal Documentation. With over 15 years of experience, I have successfully handled hundreds of cases across these specialties. See our Practice Areas page for complete details.',
    category: 'services',
  },
  {
    question: 'Can you help if I\'ve been charged with a crime?',
    answer: 'Absolutely. If you\'ve been arrested or charged with any crime, contact me immediately. Do not speak to law enforcement without legal representation. I provide aggressive criminal defense for DUI, assault, theft, drug charges, and all other criminal matters.',
    category: 'criminal',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const [filter, setFilter] = useState('all')

  const categories = [
    { id: 'all', name: 'All Questions' },
    { id: 'general', name: 'General' },
    { id: 'process', name: 'Process' },
    { id: 'services', name: 'Services' },
    { id: 'emergency', name: 'Emergency' },
  ]

  const filteredFaqs = filter === 'all' 
    ? faqs 
    : faqs.filter(faq => faq.category === filter)

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 px-4 py-2 rounded-full mb-4">
            <HelpCircle className="w-4 h-4" />
            <span className="font-semibold">Frequently Asked Questions</span>
          </div>
          
          <h2 className="heading-2 mb-4">Common Legal Questions</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Get answers to common questions about legal services, processes, and what to expect
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                filter === category.id
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {filteredFaqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
                      <HelpCircle className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                    </div>
                    <h3 className="font-semibold text-lg">{faq.question}</h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                
                <div
                  className={`px-6 overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'pb-4 max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                    <p className="text-gray-600 dark:text-gray-300">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Still Have Questions? */}
        <div className="text-center mt-12">
          <div className="inline-flex flex-col items-center gap-4 bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-2xl p-8 max-w-2xl">
            <HelpCircle className="w-12 h-12 text-primary-600 dark:text-primary-400" />
            <div>
              <h3 className="font-serif text-2xl font-semibold mb-2">Still Have Questions?</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Contact me directly for personalized answers to your specific legal questions
              </p>
            </div>
            <div className="flex gap-4">
              <a
                href="/contact"
                className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Contact Me
              </a>
              <a
                href="tel:+1234567890"
                className="border border-primary-600 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}