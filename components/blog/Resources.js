import Link from 'next/link'
import { FileText, Download, BookOpen, Video } from 'lucide-react'

const resources = [
  {
    title: 'Free Legal Guide eBook',
    description: 'Essential legal information for common situations',
    icon: BookOpen,
    type: 'PDF',
    size: '2.4 MB',
    downloads: 1240,
  },
  {
    title: 'Case Study Collection',
    description: 'Real cases and successful outcomes',
    icon: FileText,
    type: 'Collection',
    size: '5.1 MB',
    downloads: 890,
  },
  {
    title: 'Legal Rights Video Series',
    description: 'Short videos explaining your rights',
    icon: Video,
    type: 'Video',
    length: '45 min',
    views: 3450,
  },
  {
    title: 'Legal Document Templates',
    description: 'Free templates for common legal documents',
    icon: Download,
    type: 'Templates',
    items: 12,
    downloads: 2100,
  },
]

export default function Resources() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="font-serif text-xl font-semibold mb-6">Free Resources</h3>
      
      <div className="space-y-4">
        {resources.map((resource, index) => {
          const Icon = resource.icon
          return (
            <div
              key={index}
              className="group p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-primary-300 dark:hover:border-primary-700 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  </div>
                </div>
                
                <div className="flex-grow">
                  <h4 className="font-semibold group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors">
                    {resource.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    {resource.description}
                  </p>
                  
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded">
                      {resource.type}
                    </span>
                    <span className="text-xs text-gray-500">
                      {resource.downloads || resource.views || resource.items?.toLocaleString()} {resource.downloads ? 'downloads' : resource.views ? 'views' : 'templates'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      
      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <Link
          href="/resources"
          className="text-primary-600 dark:text-primary-400 font-semibold hover:underline flex items-center gap-2"
        >
          View all resources
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
      </div>
    </div>
  )
}