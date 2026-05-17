'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { Search, Calendar, User, ArrowRight } from 'lucide-react'

const BLOG_POSTS = [
  {
    id: 1,
    slug: 'pearl-millet-health-benefits',
    title: 'Pearl Millet: Ancient Grain, Modern Health Benefits',
    excerpt: 'Discover why pearl millet is gaining popularity among health-conscious consumers. Learn about its nutritional profile and how it can boost your wellness.',
    category: 'Health & Nutrition',
    author: 'Dr. Anjali Sharma',
    date: '2024-05-08',
    readTime: '5 min read',
    image: '/assets/Ragi.png',
    featured: true,
  },
  {
    id: 2,
    slug: 'millet-recipes-for-beginners',
    title: '5 Simple Millet Recipes for Beginners',
    excerpt: 'Start your millet journey with these easy-to-make recipes that are perfect for first-timers. From porridge to pilaf, we&apos;ve got you covered.',
    category: 'Recipes',
    author: 'Chef Priya Desai',
    date: '2024-05-05',
    readTime: '8 min read',
    image: '/assets/Dryfruit.png',
    featured: true,
  },
  {
    id: 3,
    slug: 'sustainable-farming-practices',
    title: 'How We Practice Sustainable Millet Farming',
    excerpt: 'Learn about our commitment to sustainable agriculture and how we ensure our farming practices protect the environment.',
    category: 'Sustainability',
    author: 'Ramesh Kumar',
    date: '2024-04-28',
    readTime: '6 min read',
    image: '/assets/Jowar.png',
    featured: false,
  },
  {
    id: 4,
    slug: 'millet-for-diabetes-management',
    title: 'Millet: A Natural Solution for Diabetes Management',
    excerpt: 'Understand how millet&apos;s low glycemic index makes it an excellent choice for managing blood sugar levels.',
    category: 'Health & Nutrition',
    author: 'Dr. Priya Mishra',
    date: '2024-04-20',
    readTime: '7 min read',
    image: '/assets/Korra.png',
    featured: false,
  },
  {
    id: 5,
    slug: 'finger-millet-calcium-powerhouse',
    title: 'Finger Millet: Nature&apos;s Calcium Powerhouse',
    excerpt: 'Explore why finger millet is considered one of the richest natural sources of calcium and how it supports bone health.',
    category: 'Health & Nutrition',
    author: 'Dr. Anjali Sharma',
    date: '2024-04-15',
    readTime: '6 min read',
    image: '/assets/Gond.png',
    featured: false,
  },
]

const CATEGORIES = ['All', 'Health & Nutrition', 'Recipes', 'Sustainability']

const RELATED_IMAGES = [
  {
    src: '/assets/Ragi.png',
    title: 'Millet Laddus',
    caption: 'Warm, wholesome and perfectly baked.',
  },
  {
    src: '/assets/Jowar.png',
    title: 'Jowar Treats',
    caption: 'Traditional flavors with modern nutrition.',
  },
  {
    src: '/assets/Dryfruit.png',
    title: 'Dry Fruit Delights',
    caption: 'Nutritious snacks made with premium ingredients.',
  },
]

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const categoryMatch = selectedCategory === 'All' || post.category === selectedCategory
    const searchMatch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    return categoryMatch && searchMatch
  })

  const featuredPost = BLOG_POSTS.find((p) => p.featured && filteredPosts.includes(p))

  return (
    <main className="min-h-screen">
      <Header />

      {/* Page Header */}
      <section className="bg-muted border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Blog & Recipes
          </h1>
          <p className="text-lg text-muted-foreground">
            Health tips, recipes, and stories from our millet community
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search */}
        <div className="mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        </div>

        {/* Featured Post */}
        {featuredPost && (
          <div className="mb-16 bg-card rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-shadow">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative h-72 md:h-full min-h-72 overflow-hidden">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/20" />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="inline-block w-fit">
                  <span className="inline-block bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium mb-4">
                    Featured
                  </span>
                </div>
                <h2 className="text-3xl font-serif font-bold text-foreground mb-4">
                  {featuredPost.title}
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center gap-6 mb-6 text-sm text-muted-foreground pb-6 border-b border-border">
                  <div className="flex items-center gap-2">
                    <User size={16} />
                    {featuredPost.author}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    {new Date(featuredPost.date).toLocaleDateString()}
                  </div>
                  <span>{featuredPost.readTime}</span>
                </div>
                <Link href={`/blog/${featuredPost.slug}`}>
                  <Button className="bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground">
                    Read Full Article
                    <ArrowRight className="ml-2" size={18} />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Categories */}
        <div className="mb-12">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-muted text-foreground hover:bg-border'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Posts Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`}>
                <article className="bg-card rounded-xl overflow-hidden border border-border hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="mb-3">
                      <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded">
                        {post.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-border pt-4 mt-auto">
                      <div className="flex gap-3">
                        <span className="flex items-center gap-1">
                          <User size={14} />
                          {post.author}
                        </span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground mb-4">No articles found matching your search.</p>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedCategory('All')
                setSearchTerm('')
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>

        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">Related Images</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                Visual Stories from Our Millet Kitchen
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {RELATED_IMAGES.map((image, i) => (
                <div key={i} className="group overflow-hidden rounded-3xl border border-border shadow-sm hover:shadow-lg transition-shadow">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-6 bg-card">
                    <h3 className="text-xl font-semibold text-foreground mb-2">{image.title}</h3>
                    <p className="text-muted-foreground">{image.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      <Footer />
    </main>
  )
}
