import { Scale, Shield, Users } from 'lucide-react'

export default function PracticeAreasHero() {
  return (
    <section className="section-padding bg-gradient-to-b from-primary-50 to-white dark:from-gray-900 dark:to-gray-950">
      <div className="container-custom">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 px-4 py-2 rounded-full mb-6">
            <Scale className="w-4 h-4" />
            <span className="font-semibold">Expert Legal Services</span>
          </div>
          
          <h1 className="heading-1 mb-6">
            Comprehensive <span className="text-primary-700 dark:text-primary-400">Legal</span> Solutions
            <span className="block text-accent-600 dark:text-accent-500">Tailored to Your Needs</span>
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            With extensive experience across multiple practice areas, I provide personalized legal 
            strategies that protect your rights and achieve optimal outcomes.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <p className="font-semibold">15+ Years</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Legal Experience</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-accent-100 dark:bg-accent-900/30 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-accent-600 dark:text-accent-400" />
              </div>
              <div>
                <p className="font-semibold">500+ Cases</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Successfully Handled</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                <Scale className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="font-semibold">98% Success</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Rate in Favorable Outcomes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}