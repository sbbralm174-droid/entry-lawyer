import Link from 'next/link'
import { TrendingUp, Calendar, Eye } from 'lucide-react'

const popularPosts = [
  {
    id: 1,
    title: '10 Common Mistakes in DUI Cases',
    views: 2450,
    date: '2024-03-01',
    category: 'Criminal Law',
  },
  {
    id: 2,
    title: 'Child Custody: What Judges Look For',
    views: 1890,
    date: '2024-02-25',
    category: 'Family Law',
  },
  {
    id: 3,
    title: 'Renter Rights You Probably Don\'t Know',
    views: 1670,
    date: '2024-02-20',
    category: 'Property Law',
  },
  {
    id: 4,
    title: 'How to Handle a Police Stop',
    views: 2100,
    date: '2024-02-15',
    category: 'Criminal Law',
  },
  {
    id: 5,
    title: 'Divorce Mediation vs Litigation',
    views: 1560,
    date: '2024-02-10',
    category: 'Family Law',
  },
]

export default function PopularPosts() {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-5 h-5 text-primary-600 dark:text-primary-400" />
        <h3 className="font-serif text-xl font-semibold">Popular Articles</h3>
      </div>
      
      <div className="space-y-4">
        {popularPosts.map((post, index) => (
          <Link
            key={post.id}
            href={`/blog/${post.id}`}
            className="block group"
          >
            <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <div className="flex-shrink-0 w-8 h-8 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
                <span className="text-primary-700 dark:text-primary-400 font-semibold">
                  {index + 1}
                </span>
              </div>
              
              <div className="flex-grow">
                <h4 className="font-medium group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
                  {post.title}
                </h4>
                <div className="flex items-center gap-3 mt-2 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {formatDate(post.date)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {post.views.toLocaleString()} views
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}