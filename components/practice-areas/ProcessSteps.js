import { Search, MessageSquare, FileCheck, Scale, Target, Award } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Initial Consultation',
    description: 'Free confidential case evaluation to understand your legal situation and goals.',
    icon: Search,
    color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
  },
  {
    number: '02',
    title: 'Case Strategy',
    description: 'Develop a customized legal strategy tailored to your specific circumstances.',
    icon: Target,
    color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
  },
  {
    number: '03',
    title: 'Document Preparation',
    description: 'Thorough preparation of all necessary legal documents and evidence.',
    icon: FileCheck,
    color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
  },
  {
    number: '04',
    title: 'Negotiation',
    description: 'Aggressive negotiation to achieve the best possible outcome without court.',
    icon: MessageSquare,
    color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400',
  },
  {
    number: '05',
    title: 'Court Representation',
    description: 'Vigorous courtroom representation if litigation becomes necessary.',
    icon: Scale,
    color: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400',
  },
  {
    number: '06',
    title: 'Case Resolution',
    description: 'Final resolution and guidance on compliance with court orders or agreements.',
    icon: Award,
    color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400',
  },
]

export default function ProcessSteps() {
  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-900/50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="heading-2 mb-4">My Legal Process</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A systematic approach to ensure every case receives the attention and strategy it deserves
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg relative group"
              >
                {/* Step Number */}
                <div className="absolute -top-4 -left-4">
                  <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-serif text-xl font-bold">
                    {step.number}
                  </div>
                </div>

                {/* Icon */}
                <div className={`w-14 h-14 ${step.color} rounded-xl flex items-center justify-center mb-4 ml-auto`}>
                  <Icon className="w-7 h-7" />
                </div>

                {/* Content */}
                <h3 className="heading-3 mb-3">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {step.description}
                </p>

                {/* Connector Line (Desktop only) */}
                {step.number !== '06' && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary-200 dark:bg-primary-800 group-hover:bg-primary-400 transition-colors" />
                )}
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-4 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="text-left">
              <h3 className="font-serif text-xl font-semibold mb-2">Ready to Start Your Case?</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Schedule your free initial consultation today
              </p>
            </div>
            <a
              href="/contact"
              className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors whitespace-nowrap"
            >
              Book Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}