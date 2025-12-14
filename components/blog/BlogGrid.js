'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Clock, User, ArrowRight, Eye, MessageCircle } from 'lucide-react'

// Mock data - In production, this would come from MongoDB
const blogPosts = [
  {
    id: 1,
    slug: 'understanding-your-rights-after-arrest',
    title: 'Understanding Your Rights After an Arrest',
    excerpt: 'Know what to do and what not to do if you or a loved one is arrested. Essential information for protecting your rights.',
    content: 'Full article content here...',
    category: 'Criminal Law',
    readTime: '5 min read',
    date: '2024-03-15',
    author: 'Johnathan Carter',
    views: 1245,
    comments: 23,
    tags: ['arrest', 'rights', 'criminal defense', 'legal advice'],
    featured: true,
    image: '/blog/arrest-rights.jpg',
  },
  {
    id: 2,
    slug: 'divorce-process-explained',
    title: 'The Divorce Process Explained: Step by Step',
    excerpt: 'A comprehensive guide to navigating divorce proceedings, from filing to final judgment.',
    content: 'Full article content here...',
    category: 'Family Law',
    readTime: '8 min read',
    date: '2024-03-10',
    author: 'Johnathan Carter',
    views: 1890,
    comments: 42,
    tags: ['divorce', 'family law', 'separation', 'legal process'],
    featured: true,
    image: '/blog/divorce-process.jpg',
  },
  {
    id: 3,
    slug: 'tenant-rights-landlord-disputes',
    title: 'Tenant Rights in Landlord Disputes',
    excerpt: 'What every renter needs to know about their rights when facing landlord issues.',
    content: 'Full article content here...',
    category: 'Property Law',
    readTime: '6 min read',
    date: '2024-03-05',
    author: 'Johnathan Carter',
    views: 956,
    comments: 18,
    tags: ['tenant rights', 'landlord', 'property law', 'rental'],
    featured: false,
    image: '/blog/tenant-rights.jpg',
  },
  {
    id: 4,
    slug: 'will-estate-planning-importance',
    title: 'The Importance of Will and Estate Planning',
    excerpt: 'Why everyone needs estate planning and how to get started protecting your assets.',
    content: 'Full article content here...',
    category: 'Estate Planning',
    readTime: '7 min read',
    date: '2024-02-28',
    author: 'Johnathan Carter',
    views: 1450,
    comments: 31,
    tags: ['estate planning', 'will', 'trust', 'inheritance'],
    featured: false,
    image: '/blog/estate-planning.jpg',
  },
  {
    id: 5,
    slug: 'dui-defense-strategies',
    title: 'Effective DUI Defense Strategies',
    excerpt: 'Understanding DUI charges and the best defense approaches for different situations.',
    content: 'Full article content here...',
    category: 'Criminal Law',
    readTime: '9 min read',
    date: '2024-02-20',
    author: 'Johnathan Carter',
    views: 2100,
    comments: 56,
    tags: ['dui', 'drunk driving', 'criminal defense', 'traffic'],
    featured: true,
    image: '/blog/dui-defense.jpg',
  },
  {
    id: 6,
    slug: 'child-custody-guide',
    title: 'A Complete Guide to Child Custody Arrangements',
    excerpt: 'Navigating child custody decisions and creating parenting plans that work.',
    content: 'Full article content here...',
    category: 'Family Law',
    readTime: '10 min read',
    date: '2024-02-15',
    author: 'Johnathan Carter',
    views: 1780,
    comments: 39,
    tags: ['child custody', 'parenting', 'family law', 'children'],
    featured: false,
    image: '/blog/child-custody.jpg',
  },
  {
    id: 7,
    slug: 'contract-dispute-resolution',
    title: 'How to Resolve Contract Disputes Effectively',
    excerpt: 'Steps to take when facing contract disagreements in business or personal matters.',
    content: 'Full article content here...',
    category: 'Business Law',
    readTime: '6 min read',
    date: '2024-02-10',
    author: 'Johnathan Carter',
    views: 1120,
    comments: 27,
    tags: ['contracts', 'business law', 'disputes', 'legal'],
    featured: false,
    image: '/blog/contract-disputes.jpg',
  },
  {
    id: 8,
    slug: 'personal-injury-claims',
    title: 'What to Know About Personal Injury Claims',
    excerpt: 'Essential information for pursuing compensation after an accident or injury.',
    content: 'Full article content here...',
    category: 'Personal Injury',
    readTime: '8 min read',
    date: '2024-02-05',
    author: 'Johnathan Carter',
    views: 1650,
    comments: 34,
    tags: ['personal injury', 'accident', 'compensation', 'insurance'],
    featured: true,
    image: '/blog/personal-injury.jpg',
  },
]

export default function BlogGrid() {
  const [currentPage, setCurrentPage] = useState(1)
  const postsPerPage = 6
  const totalPages = Math.ceil(blogPosts.length / postsPerPage)

  const startIndex = (currentPage - 1) * postsPerPage
  const currentPosts = blogPosts.slice(startIndex, startIndex + postsPerPage)

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div>
      {/* Featured Posts */}
      <div className="mb-12">
        <h2 className="font-serif text-2xl font-semibold mb-6">Featured Articles</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {blogPosts
            .filter(post => post.featured)
            .slice(0, 2)
            .map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group block bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden card-hover"
              >
                <div className="relative h-48 bg-gradient-to-r from-primary-500 to-primary-600">
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 text-primary-700 text-xs font-semibold px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="font-serif text-xl font-semibold mb-3 group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {formatDate(post.date)}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {post.readTime}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
        </div>
      </div>

      {/* All Posts Grid */}
      <div className="mb-12">
        <h2 className="font-serif text-2xl font-semibold mb-6">Latest Articles</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {currentPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden card-hover"
            >
              <Link href={`/blog/${post.slug}`} className="block">
                {/* Post Header */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 text-xs font-semibold px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Eye className="w-4 h-4" />
                      {post.views.toLocaleString()}
                    </div>
                  </div>

                  {/* Post Title */}
                  <h3 className="font-serif text-xl font-semibold mb-3 group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors">
                    {post.title}
                  </h3>

                  {/* Post Excerpt */}
                  <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  {/* Post Meta */}
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {post.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {formatDate(post.date)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4" />
                        {post.comments}
                      </div>
                      <Clock className="w-4 h-4" />
                      {post.readTime}
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="px-6 pb-6 pt-4 border-t border-gray-100 dark:border-gray-700">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.slice(0, 3).map((tag, index) => (
                      <span
                        key={index}
                        className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded"
                      >
                        #{tag}
                      </span>
                    ))}
                    {post.tags.length > 3 && (
                      <span className="text-xs text-gray-500">
                        +{post.tags.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            Previous
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-4 py-2 rounded-lg ${
                currentPage === page
                  ? 'bg-primary-600 text-white'
                  : 'border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              {page}
            </button>
          ))}
          
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}