import { Star, Quote } from 'lucide-react'

export default function TestimonialsHero() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 px-4 py-2 rounded-full mb-6">
            <Star className="w-4 h-4 fill-current" />
            <span className="font-semibold">Client Testimonials</span>
            <Star className="w-4 h-4 fill-current" />
          </div>
          
          <h1 className="heading-1 mb-6">
            Trusted by <span className="text-primary-700 dark:text-primary-400">Hundreds</span> of Satisfied Clients
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Don't just take our word for it. Read real stories from clients who have trusted 
            us with their legal matters and achieved successful outcomes.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 items-center">
            <div className="flex items-center gap-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-accent-500 fill-current" />
              ))}
              <span className="font-semibold">4.9/5 Rating</span>
            </div>
            <div className="w-2 h-2 bg-gray-300 rounded-full" />
            <div className="text-gray-600 dark:text-gray-300">
              <span className="font-semibold">500+</span> Cases Successfully Handled
            </div>
            <div className="w-2 h-2 bg-gray-300 rounded-full" />
            <div className="text-gray-600 dark:text-gray-300">
              <span className="font-semibold">98%</span> Client Satisfaction Rate
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}