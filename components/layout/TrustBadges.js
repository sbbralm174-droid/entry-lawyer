import { ShieldCheck, Award, Clock, Users } from 'lucide-react'

export default function TrustBadges() {
  return (
    <div className="bg-white dark:bg-gray-800 py-8 shadow-lg">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="inline-flex p-3 bg-green-100 dark:bg-green-900/30 rounded-full mb-3">
              <ShieldCheck className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Licensed & Insured</h4>
            <p className="text-sm text-gray-600 dark:text-gray-300">State Bar Certified</p>
          </div>
          
          <div className="text-center">
            <div className="inline-flex p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-3">
              <Award className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h4 className="font-semibold text-gray-900 dark:text-white">15+ Years Experience</h4>
            <p className="text-sm text-gray-600 dark:text-gray-300">Proven Track Record</p>
          </div>
          
          <div className="text-center">
            <div className="inline-flex p-3 bg-amber-100 dark:bg-amber-900/30 rounded-full mb-3">
              <Clock className="w-8 h-8 text-amber-600 dark:text-amber-400" />
            </div>
            <h4 className="font-semibold text-gray-900 dark:text-white">24/7 Availability</h4>
            <p className="text-sm text-gray-600 dark:text-gray-300">Emergency Support</p>
          </div>
          
          <div className="text-center">
            <div className="inline-flex p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full mb-3">
              <Users className="w-8 h-8 text-purple-600 dark:text-purple-400" />
            </div>
            <h4 className="font-semibold text-gray-900 dark:text-white">500+ Clients</h4>
            <p className="text-sm text-gray-600 dark:text-gray-300">Satisfied Customers</p>
          </div>
        </div>
      </div>
    </div>
  )
}