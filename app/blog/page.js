import BlogHero from '@/components/blog/BlogHero'
import BlogGrid from '@/components/blog/BlogGrid'
import CategoriesFilter from '@/components/blog/CategoriesFilter'
import PopularPosts from '@/components/blog/PopularPosts'
import Newsletter from '@/components/blog/Newsletter'
import Resources from '@/components/blog/Resources'

export default function BlogPage() {
  return (
    <div className="pt-32 pb-20">
      <BlogHero />
      <div className="container-custom">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <CategoriesFilter />
            <BlogGrid />
          </div>
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-8">
              <PopularPosts />
              <Newsletter />
              <Resources />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}