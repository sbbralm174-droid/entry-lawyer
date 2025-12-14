'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  Shield, 
  Users, 
  Scale, 
  Home, 
  FileText, 
  Handshake,
  Briefcase,
  Banknote,
  Car,
  Heart,
  Building,
  Lock
} from 'lucide-react'

const practiceAreas = [
  {
    id: 'criminal-law',
    title: 'Criminal Law',
    description: 'Defense against criminal charges including DUI, assault, theft, drug offenses, and white-collar crimes.',
    icon: Shield,
    features: [
      'Bail Hearings & Reduction',
      'Case Investigation',
      'Plea Negotiations',
      'Trial Representation',
      'Appeals & Post-Conviction Relief'
    ],
    color: 'from-red-500 to-red-600',
    iconColor: 'text-red-600 dark:text-red-400',
    bgColor: 'bg-red-50 dark:bg-red-900/20',
    details: 'Protecting your rights and freedom through aggressive defense strategies.',
  },
  {
    id: 'family-law',
    title: 'Family Law',
    description: 'Comprehensive family legal services including divorce, child custody, and domestic matters.',
    icon: Users,
    features: [
      'Divorce & Legal Separation',
      'Child Custody & Support',
      'Alimony & Spousal Support',
      'Prenuptial Agreements',
      'Domestic Violence Protection'
    ],
    color: 'from-blue-500 to-blue-600',
    iconColor: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    details: 'Guiding families through difficult transitions with compassion and expertise.',
  },
  {
    id: 'civil-litigation',
    title: 'Civil Litigation',
    description: 'Representation in civil disputes, contract issues, and personal injury claims.',
    icon: Scale,
    features: [
      'Contract Disputes',
      'Personal Injury Claims',
      'Property Damage',
      'Business Litigation',
      'Debt Collection Defense'
    ],
    color: 'from-green-500 to-green-600',
    iconColor: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-green-50 dark:bg-green-900/20',
    details: 'Resolving civil disputes through negotiation or vigorous courtroom representation.',
  },
  {
    id: 'property-law',
    title: 'Property & Real Estate',
    description: 'Legal assistance with property transactions, disputes, and landlord-tenant issues.',
    icon: Home,
    features: [
      'Property Transactions',
      'Landlord-Tenant Disputes',
      'Boundary Disputes',
      'Real Estate Contracts',
      'Zoning & Land Use'
    ],
    color: 'from-amber-500 to-amber-600',
    iconColor: 'text-amber-600 dark:text-amber-400',
    bgColor: 'bg-amber-50 dark:bg-amber-900/20',
    details: 'Protecting your property rights and real estate investments.',
  },
  {
    id: 'legal-documentation',
    title: 'Legal Documentation',
    description: 'Drafting and reviewing legal documents, contracts, and agreements.',
    icon: FileText,
    features: [
      'Contract Drafting & Review',
      'Wills & Trusts',
      'Power of Attorney',
      'Business Agreements',
      'Legal Notices & Demand Letters'
    ],
    color: 'from-purple-500 to-purple-600',
    iconColor: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-purple-50 dark:bg-purple-900/20',
    details: 'Ensuring your legal documents are comprehensive and enforceable.',
  },
  {
    id: 'consultation',
    title: 'Legal Consultation',
    description: 'Expert legal advice and strategy for various personal and business matters.',
    icon: Handshake,
    features: [
      'Case Evaluation',
      'Legal Strategy Planning',
      'Risk Assessment',
      'Compliance Advice',
      'Second Opinions'
    ],
    color: 'from-cyan-500 to-cyan-600',
    iconColor: 'text-cyan-600 dark:text-cyan-400',
    bgColor: 'bg-cyan-50 dark:bg-cyan-900/20',
    details: 'Providing clear, actionable legal guidance for informed decisions.',
  },
  {
    id: 'employment-law',
    title: 'Employment Law',
    description: 'Protecting employee rights and advising employers on labor compliance.',
    icon: Briefcase,
    features: [
      'Wrongful Termination',
      'Discrimination Claims',
      'Wage & Hour Disputes',
      'Employment Contracts',
      'Workplace Harassment'
    ],
    color: 'from-indigo-500 to-indigo-600',
    iconColor: 'text-indigo-600 dark:text-indigo-400',
    bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
    details: 'Advocating for fair treatment in the workplace.',
  },
  {
    id: 'bankruptcy',
    title: 'Bankruptcy & Debt',
    description: 'Debt relief solutions including bankruptcy filing and creditor negotiations.',
    icon: Banknote,
    features: [
      'Chapter 7 Bankruptcy',
      'Chapter 13 Bankruptcy',
      'Debt Negotiation',
      'Creditor Harassment',
      'Foreclosure Defense'
    ],
    color: 'from-emerald-500 to-emerald-600',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
    details: 'Helping individuals and businesses achieve financial fresh starts.',
  },
]

export default function PracticeAreasGrid() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Areas' },
    { id: 'criminal-law', name: 'Criminal Law' },
    { id: 'family-law', name: 'Family Law' },
    { id: 'civil-litigation', name: 'Civil Litigation' },
    { id: 'property-law', name: 'Property Law' },
    { id: 'other', name: 'Other Services' },
  ]

  const filteredAreas = selectedCategory === 'all' 
    ? practiceAreas 
    : selectedCategory === 'other'
    ? practiceAreas.filter(area => ['employment-law', 'bankruptcy', 'legal-documentation', 'consultation'].includes(area.id))
    : practiceAreas.filter(area => area.id === selectedCategory)

  return (
    <section className="section-padding">
      <div className="container-custom">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Practice Areas Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAreas.map((area) => {
            const Icon = area.icon
            return (
              <div
                key={area.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden card-hover group"
              >
                {/* Header with Gradient */}
                <div className={`h-2 bg-gradient-to-r ${area.color}`} />
                
                <div className="p-6">
                  {/* Icon and Title */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 ${area.bgColor} rounded-lg flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 ${area.iconColor}`} />
                    </div>
                    <h3 className="heading-3 group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors">
                      {area.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {area.description}
                  </p>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-sm text-gray-500 dark:text-gray-400 mb-2">
                      Services Include:
                    </h4>
                    <ul className="space-y-1">
                      {area.features.slice(0, 3).map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
                          {feature}
                        </li>
                      ))}
                      {area.features.length > 3 && (
                        <li className="text-sm text-primary-600 dark:text-primary-400">
                          + {area.features.length - 3} more services
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex gap-3">
                    <Link
                      href={`/practice-areas/${area.id}`}
                      className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 px-4 rounded-lg text-center transition-colors"
                    >
                      Learn More
                    </Link>
                    <Link
                      href={`/contact?practice=${area.id}`}
                      className="flex-1 border border-primary-600 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 font-semibold py-2 px-4 rounded-lg text-center transition-colors"
                    >
                      Free Consultation
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 text-white">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-serif font-bold mb-2">15+</div>
              <p className="text-white/80">Years Experience</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-serif font-bold mb-2">500+</div>
              <p className="text-white/80">Cases Handled</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-serif font-bold mb-2">98%</div>
              <p className="text-white/80">Client Satisfaction</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-serif font-bold mb-2">24/7</div>
              <p className="text-white/80">Emergency Service</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}