import { Award, Clock, Shield, Users, Target, ThumbsUp } from 'lucide-react'

const features = [
  {
    icon: Award,
    title: '15+ Years Experience',
    description: 'Extensive legal expertise across multiple practice areas.',
  },
  {
    icon: Shield,
    title: 'Client Confidentiality',
    description: 'Your privacy and confidentiality are our top priority.',
  },
  {
    icon: Clock,
    title: '24/7 Availability',
    description: 'Emergency legal support whenever you need it.',
  },
  {
    icon: Users,
    title: 'Personalized Attention',
    description: 'One-on-one dedicated service for every client.',
  },
  {
    icon: Target,
    title: 'Strategic Approach',
    description: 'Customized legal strategies for optimal outcomes.',
  },
  {
    icon: ThumbsUp,
    title: 'Transparent Pricing',
    description: 'Clear, upfront fees with no hidden costs.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="heading-2 mb-6">Why Choose Me As Your Legal Advocate</h2>
            <p className="body-text mb-6">
              As an independent legal practitioner, I provide focused, personalized attention 
              to every case. Unlike large firms, you work directly with me, ensuring consistent, 
              dedicated representation.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Direct Client-Attorney Relationship</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    You communicate directly with me, ensuring clear understanding and effective strategy.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-accent-100 dark:bg-accent-900/30 rounded-lg flex items-center justify-center">
                    <Target className="w-6 h-6 text-accent-600 dark:text-accent-400" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Results-Driven Approach</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    I focus on achieving the best possible outcome for your specific situation.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <div
                    key={index}
                    className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg card-hover"
                  >
                    <div className="inline-flex p-3 rounded-lg bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {feature.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}