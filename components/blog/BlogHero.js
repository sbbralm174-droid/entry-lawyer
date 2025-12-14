import { FileText, BookOpen, TrendingUp } from 'lucide-react'

export default function BlogHero() {
  return (
    <section className="section-padding bg-gradient-to-b from-primary-50 to-white dark:from-gray-900 dark:to-gray-950">
      <div className="container-custom">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 px-4 py-2 rounded-full mb-6">
            <BookOpen className="w-4 h-4" />
            <span className="font-semibold">Legal Insights & Resources</span>
          </div>
          
          <h1 className="heading-1 mb-6">
            Legal <span className="text-primary-700 dark:text-primary-400">Knowledge</span> Hub
            <span className="block text-accent-600 dark:text-accent-500">Expert Advice & Updates</span>
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Stay informed with the latest legal insights, case updates, and practical advice 
            from an experienced attorney. Your guide to understanding the law.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <p className="font-semibold">100+ Articles</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Legal Resources</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-accent-100 dark:bg-accent-900/30 rounded-full flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-accent-600 dark:text-accent-400" />
              </div>
              <div>
                <p className="font-semibold">Monthly Updates</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Latest Laws & Cases</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="font-semibold">Free Guides</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Downloadable Resources</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}