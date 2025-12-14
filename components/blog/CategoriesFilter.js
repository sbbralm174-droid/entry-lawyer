'use client'

import { useState } from 'react'
import { Search, Filter } from 'lucide-react'

const categories = [
  { id: 'all', name: 'All Categories', count: 42 },
  { id: 'criminal', name: 'Criminal Law', count: 12 },
  { id: 'family', name: 'Family Law', count: 8 },
  { id: 'property', name: 'Property Law', count: 6 },
  { id: 'business', name: 'Business Law', count: 5 },
  { id: 'personal-injury', name: 'Personal Injury', count: 7 },
  { id: 'estate', name: 'Estate Planning', count: 4 },
]

const tags = [
  'Legal Tips', 'Case Studies', 'Law Updates', 'Client Rights',
  'Court Procedures', 'Legal Documents', 'Prevention', 'Rights'
]

export default function CategoriesFilter() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="mb-8">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
        {/* Search Bar */}
        <div className="relative w-full md:w-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full md:w-64 pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-500" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name} ({category.count})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, index) => (
          <button
            key={index}
            className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-700 dark:hover:text-primary-400 transition-colors"
          >
            #{tag}
          </button>
        ))}
      </div>
    </div>
  )
}