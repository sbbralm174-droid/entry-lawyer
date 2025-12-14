import { notFound } from 'next/navigation'
import BlogPostDetail from '@/components/blog/BlogPostDetail'
import RelatedPosts from '@/components/blog/RelatedPosts'
import AuthorBio from '@/components/blog/AuthorBio'
import Comments from '@/components/blog/Comments'
import Newsletter from '@/components/blog/Newsletter'

// Mock data - In production, this would come from MongoDB
const blogPosts = {
  'understanding-your-rights-after-arrest': {
    id: 1,
    slug: 'understanding-your-rights-after-arrest',
    title: 'Understanding Your Rights After an Arrest: A Complete Guide',
    excerpt: 'Know what to do and what not to do if you or a loved one is arrested. Essential information for protecting your rights.',
    content: `
      <h2>Your Rights During an Arrest</h2>
      <p>Being arrested can be a terrifying experience, but knowing your rights can make a significant difference in how your case progresses. The United States Constitution provides several protections for individuals who are arrested.</p>
      
      <h3>1. The Right to Remain Silent</h3>
      <p>You have the right to remain silent and not answer any questions from law enforcement. Anything you say can and will be used against you in court. It's often best to politely state: "I wish to remain silent and I would like to speak with my attorney."</p>
      
      <h3>2. The Right to an Attorney</h3>
      <p>You have the right to have an attorney present during any questioning. If you cannot afford one, the court will appoint one for you. Never waive this right—always insist on having legal representation.</p>
      
      <h3>3. The Right to Know the Charges</h3>
      <p>Law enforcement must inform you of the charges against you. They should also read you your Miranda rights before any custodial interrogation.</p>
      
      <h2>What to Do If You're Arrested</h2>
      <ul>
        <li><strong>Stay calm</strong> and don't resist arrest</li>
        <li><strong>Invoke your rights</strong> clearly and politely</li>
        <li><strong>Don't consent to searches</strong> without a warrant</li>
        <li><strong>Remember details</strong> about the arrest</li>
        <li><strong>Contact an attorney</strong> immediately</li>
      </ul>
      
      <h2>Common Mistakes to Avoid</h2>
      <p>Many people make critical errors during and after an arrest that can harm their case:</p>
      <ol>
        <li>Trying to talk your way out of the situation</li>
        <li>Consenting to searches without a warrant</li>
        <li>Discussing your case with cellmates or visitors</li>
        <li>Posting about your arrest on social media</li>
        <li>Missing court dates or deadlines</li>
      </ol>
      
      <h2>When to Contact a Lawyer</h2>
      <p>Contact a criminal defense attorney as soon as possible after an arrest. The earlier we get involved, the better we can protect your rights and build your defense strategy.</p>
    `,
    category: 'Criminal Law',
    readTime: '5 min read',
    date: '2024-03-15',
    author: 'Johnathan Carter',
    authorBio: 'Criminal defense attorney with 15+ years of experience handling complex cases.',
    views: 1245,
    comments: 23,
    tags: ['arrest', 'rights', 'criminal defense', 'legal advice', 'Miranda rights'],
    featured: true,
    metaTitle: 'Understanding Your Rights After an Arrest | Legal Guide',
    metaDescription: 'Complete guide to understanding and exercising your rights after an arrest. Learn what to do and what to avoid from an experienced criminal defense attorney.',
  },
  // Add other blog posts similarly
}

export default function BlogPostPage({ params }) {
  const { slug } = params
  const post = blogPosts[slug]

  if (!post) {
    notFound()
  }

  return (
    <div className="pt-32 pb-20">
      <div className="container-custom">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <BlogPostDetail post={post} />
            <AuthorBio author={post.author} bio={post.authorBio} />
            <Comments postId={post.id} />
          </div>
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-8">
              <RelatedPosts currentSlug={slug} />
              <Newsletter />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export async function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({
    slug,
  }))
}

export async function generateMetadata({ params }) {
  const { slug } = params
  const post = blogPosts[slug]

  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
    },
  }
}