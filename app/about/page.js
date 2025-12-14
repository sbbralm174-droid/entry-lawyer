import Image from 'next/image'
import { Award, GraduationCap, Users, Target } from 'lucide-react'
import config from '@/lib/config'

export default function AboutPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="container-custom">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="heading-1 mb-6">About Johnathan Carter</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Dedicated legal professional committed to protecting your rights 
            and achieving justice through expert representation.
          </p>
        </div>

        {/* Profile Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-[3/4] bg-gradient-to-br from-primary-600 to-primary-800" />
            </div>
          </div>
          
          <div>
            <h2 className="heading-2 mb-6">My Legal Philosophy</h2>
            <div className="space-y-6">
              <p className="body-text">
                With over 15 years of experience in the legal field, I believe that every client 
                deserves personalized attention and vigorous representation. My practice is built 
                on the principles of integrity, transparency, and unwavering commitment to justice.
              </p>
              
              <p className="body-text">
                As an independent practitioner, I offer the dedication of a boutique firm with 
                the expertise typically found in larger establishments. You'll work directly 
                with me throughout your case, ensuring consistent communication and a 
                strategy tailored to your unique situation.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary-50 dark:bg-primary-900/20 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Award className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    <h3 className="font-semibold">15+ Years</h3>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Legal Experience</p>
                </div>
                
                <div className="bg-accent-50 dark:bg-accent-900/20 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Users className="w-5 h-5 text-accent-600 dark:text-accent-400" />
                    <h3 className="font-semibold">500+ Cases</h3>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Successfully Handled</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Education & Credentials */}
        <div className="mb-20">
          <h2 className="heading-2 text-center mb-12">Education & Credentials</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex p-4 bg-primary-100 dark:bg-primary-900/30 rounded-full mb-4">
                <GraduationCap className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">Education</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Juris Doctor<br />
                Harvard Law School<br />
                <em>Graduated Magna Cum Laude</em>
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex p-4 bg-accent-100 dark:bg-accent-900/30 rounded-full mb-4">
                <Award className="w-8 h-8 text-accent-600 dark:text-accent-400" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">Bar Admissions</h3>
              <p className="text-gray-600 dark:text-gray-300">
                State Bar Association<br />
                Federal District Court<br />
                Supreme Court of the United States
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex p-4 bg-green-100 dark:bg-green-900/30 rounded-full mb-4">
                <Target className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">Professional Memberships</h3>
              <p className="text-gray-600 dark:text-gray-300">
                American Bar Association<br />
                National Association of Criminal Defense Lawyers<br />
                State Trial Lawyers Association
              </p>
            </div>
          </div>
        </div>

        {/* Approach Section */}
        <div className="bg-gray-50 dark:bg-gray-900/50 rounded-2xl p-8 md:p-12">
          <h2 className="heading-2 text-center mb-8">My Approach to Legal Representation</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-serif font-bold text-primary-600 dark:text-primary-400 mb-2">01</div>
              <h3 className="font-semibold mb-2">Initial Consultation</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Free, confidential case evaluation to understand your situation
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-serif font-bold text-primary-600 dark:text-primary-400 mb-2">02</div>
              <h3 className="font-semibold mb-2">Case Strategy</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Develop a customized legal strategy tailored to your goals
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-serif font-bold text-primary-600 dark:text-primary-400 mb-2">03</div>
              <h3 className="font-semibold mb-2">Vigorous Representation</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Aggressive advocacy through negotiation or litigation
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-serif font-bold text-primary-600 dark:text-primary-400 mb-2">04</div>
              <h3 className="font-semibold mb-2">Client Communication</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Regular updates and transparent communication throughout
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}