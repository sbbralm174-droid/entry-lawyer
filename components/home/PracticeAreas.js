import Link from 'next/link'
import { Scale, Users, FileText, Home, Shield, Handshake } from 'lucide-react'

const practiceAreas = [
  {
    id: 1,
    title: 'Criminal Law',
    description: 'Defense against criminal charges, bail hearings, appeals, and legal representation in court.',
    icon: Shield,
    link: '/practice-areas/criminal-law',
    color: 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400',
  },
  {
    id: 2,
    title: 'Family Law',
    description: 'Divorce, child custody, alimony, adoption, and domestic violence cases.',
    icon: Users,
    link: '/practice-areas/family-law',
    color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
  },
  {
    id: 3,
    title: 'Civil Litigation',
    description: 'Property disputes, contract disagreements, personal injury claims, and more.',
    icon: Scale,
    link: '/practice-areas/civil-litigation',
    color: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400',
  },
  {
    id: 4,
    title: 'Property & Land Issues',
    description: 'Property disputes, land acquisition, tenant rights, and real estate transactions.',
    icon: Home,
    link: '/practice-areas/property-law',
    color: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400',
  },
  {
    id: 5,
    title: 'Legal Documentation',
    description: 'Drafting legal notices, contracts, agreements, wills, and power of attorney.',
    icon: FileText,
    link: '/practice-areas/documentation',
    color: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400',
  },
  {
    id: 6,
    title: 'Consultation Services',
    description: 'Legal advice, case evaluation, and guidance for various legal matters.',
    icon: Handshake,
    link: '/practice-areas/consultation',
    color: 'bg-cyan-50 dark:bg-cyan-900/20 text-cyan-600 dark:text-cyan-400',
  },
]

export default function PracticeAreas() {
  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-900/50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="heading-2 mb-4">Practice Areas</h2>
          <p className="body-text max-w-3xl mx-auto">
            I provide comprehensive legal services across various practice areas, 
            ensuring personalized attention and expert representation for every client.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {practiceAreas.map((area) => {
            const Icon = area.icon
            return (
              <Link
                key={area.id}
                href={area.link}
                className="group card-hover bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
              >
                <div className={`inline-flex p-3 rounded-lg ${area.color} mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                
                <h3 className="heading-3 mb-3 group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors">
                  {area.title}
                </h3>
                
                <p className="body-text mb-4">
                  {area.description}
                </p>
                
                <div className="inline-flex items-center text-primary-700 dark:text-primary-400 font-semibold group-hover:underline">
                  Learn More
                  <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </Link>
            )
          })}
        </div>
        
        <div className="text-center mt-12">
          <Link href="/practice-areas" className="btn-primary">
            View All Practice Areas
          </Link>
        </div>
      </div>
    </section>
  )
}