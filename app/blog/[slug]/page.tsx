'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Calendar, User, Share2, Heart, ArrowRight } from 'lucide-react'
import { useState } from 'react'

const BLOG_POSTS_DATA = {
  'pearl-millet-health-benefits': {
    title: 'Pearl Millet: Ancient Grain, Modern Health Benefits',
    author: 'Dr. Anjali Sharma',
    date: '2024-05-08',
    readTime: '5 min read',
    category: 'Health & Nutrition',
    image: '🌾',
    excerpt: 'Discover why pearl millet is gaining popularity among health-conscious consumers. Learn about its nutritional profile and how it can boost your wellness.',
    content: `
      <h2>Introduction</h2>
      <p>Pearl millet, scientifically known as Pennisetum glaucum, is one of the oldest cultivated crops in the world. For thousands of years, it has been a staple grain in Africa and Asia, and today it&apos;s gaining recognition globally as a superfood.</p>

      <h2>Nutritional Profile</h2>
      <p>Pearl millet is incredibly nutrient-dense, offering:</p>
      <ul>
        <li><strong>High in Protein:</strong> Contains 11-12% protein, making it valuable for vegetarians and vegans</li>
        <li><strong>Rich in Fiber:</strong> Supports digestive health and promotes satiety</li>
        <li><strong>Mineral-Rich:</strong> Contains magnesium, phosphorus, manganese, and zinc</li>
        <li><strong>Antioxidant Compounds:</strong> Helps protect cells from oxidative stress</li>
      </ul>

      <h2>Health Benefits</h2>
      <p><strong>1. Blood Sugar Management:</strong> Pearl millet has a low glycemic index, making it excellent for managing blood sugar levels. This makes it particularly beneficial for people with diabetes or prediabetes.</p>
      
      <p><strong>2. Heart Health:</strong> The magnesium content in pearl millet helps regulate blood pressure and supports cardiovascular function. Additionally, its fiber content can help reduce cholesterol levels.</p>
      
      <p><strong>3. Bone Strength:</strong> With significant amounts of phosphorus and magnesium, pearl millet supports bone density and helps prevent osteoporosis.</p>
      
      <p><strong>4. Weight Management:</strong> The combination of protein and fiber in pearl millet promotes fullness and reduces overall calorie intake, making it an excellent choice for weight management.</p>
      
      <p><strong>5. Digestive Health:</strong> The fiber content aids in digestion, promotes beneficial gut bacteria, and helps prevent constipation.</p>

      <h2>How to Include Pearl Millet in Your Diet</h2>
      <p>Here are some delicious ways to incorporate pearl millet into your daily meals:</p>
      <ul>
        <li><strong>Porridge:</strong> Cook millet with milk and add fruits, nuts, and honey for a nutritious breakfast</li>
        <li><strong>Pilaf:</strong> Use millet as a substitute for rice in traditional pilaf recipes</li>
        <li><strong>Soup Base:</strong> Add millet to vegetable soups for added nutrition</li>
        <li><strong>Baking:</strong> Use millet flour in breads and baked goods</li>
        <li><strong>Salads:</strong> Add cooked millet to grain bowls and salads</li>
      </ul>

      <h2>Conclusion</h2>
      <p>Pearl millet represents a perfect blend of ancient wisdom and modern nutrition. Whether you&apos;re looking to improve your health, manage your weight, or simply diversify your grain intake, pearl millet is an excellent choice that offers numerous benefits without compromising on taste.</p>
    `,
    relatedPosts: [4, 5],
  },
  'millet-recipes-for-beginners': {
    title: '5 Simple Millet Recipes for Beginners',
    author: 'Chef Priya Desai',
    date: '2024-05-05',
    readTime: '8 min read',
    category: 'Recipes',
    image: '🍲',
    excerpt: 'Start your millet journey with these easy-to-make recipes that are perfect for first-timers.',
    content: `
      <h2>Getting Started with Millet</h2>
      <p>Are you new to millet? Don&apos;t worry! These five simple recipes will help you discover the versatility and delicious taste of this ancient grain. Each recipe is beginner-friendly and requires common kitchen ingredients.</p>

      <h2>1. Simple Millet Porridge</h2>
      <p><strong>Ingredients:</strong> 1 cup millet, 3 cups milk, 1 tbsp honey, 1/2 tsp cinnamon, sliced banana, almonds</p>
      <p><strong>Steps:</strong></p>
      <ol>
        <li>Roast millet in a dry pan for 2-3 minutes until fragrant</li>
        <li>Add milk and bring to boil</li>
        <li>Simmer on low heat for 15-20 minutes, stirring occasionally</li>
        <li>Add honey and cinnamon, stir well</li>
        <li>Serve hot, topped with banana and almonds</li>
      </ol>

      <h2>2. Millet and Vegetable Pilaf</h2>
      <p><strong>Ingredients:</strong> 1 cup millet, 2 tbsp ghee, 1 onion, 1 cup mixed vegetables, 2 cups vegetable broth, salt to taste</p>
      <p><strong>Steps:</strong></p>
      <ol>
        <li>Heat ghee and sauté onions until golden</li>
        <li>Add millet and toast for 2 minutes</li>
        <li>Add vegetables and broth</li>
        <li>Cover and cook on low heat for 15-20 minutes</li>
        <li>Fluff with a fork and serve</li>
      </ol>

      <h2>3. Millet Upma</h2>
      <p><strong>Ingredients:</strong> 1 cup cooked millet, 2 tbsp oil, mustard seeds, curry leaves, 1 onion, 1 carrot, peas, salt to taste</p>
      <p><strong>Steps:</strong></p>
      <ol>
        <li>Heat oil and add mustard seeds</li>
        <li>Add curry leaves, onions, and vegetables</li>
        <li>Stir-fry until vegetables are tender</li>
        <li>Add cooked millet and mix well</li>
        <li>Season with salt and serve hot</li>
      </ol>

      <h2>4. Millet Soup</h2>
      <p><strong>Ingredients:</strong> 1/2 cup millet, 4 cups vegetable broth, 1 potato, 1 carrot, 1 onion, garlic, herbs</p>
      <p><strong>Steps:</strong></p>
      <ol>
        <li>Roast millet for 2 minutes</li>
        <li>Add to boiling broth</li>
        <li>Add diced vegetables</li>
        <li>Simmer for 20-25 minutes</li>
        <li>Season with herbs and serve</li>
      </ol>

      <h2>5. Millet and Banana Smoothie</h2>
      <p><strong>Ingredients:</strong> 1/2 cup cooked millet, 1 banana, 1 cup yogurt, 1 tbsp honey, 1/2 tsp vanilla</p>
      <p><strong>Steps:</strong></p>
      <ol>
        <li>Blend all ingredients until smooth</li>
        <li>Add ice if desired</li>
        <li>Serve immediately</li>
      </ol>

      <h2>Tips for Success</h2>
      <ul>
        <li>Roast millet before cooking to enhance flavor</li>
        <li>Use a 1:2 or 1:3 ratio of millet to liquid</li>
        <li>Always rinse millet before cooking</li>
        <li>Don&apos;t rush the cooking process – millet needs proper time to absorb liquid</li>
      </ul>
    `,
    relatedPosts: [1, 3],
  },
}

export default function BlogPostPage({ params }) {
  const post = BLOG_POSTS_DATA[params.slug] || BLOG_POSTS_DATA['pearl-millet-health-benefits']
  const [isLiked, setIsLiked] = useState(false)

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="bg-muted border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="inline-block bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium mb-4">
            {post.category}
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
            {post.title}
          </h1>
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <User size={18} />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={18} />
              <span>{new Date(post.date).toLocaleDateString()}</span>
            </div>
            <span>{post.readTime}</span>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-gradient-to-br from-accent/20 to-secondary/20 rounded-2xl h-96 flex items-center justify-center mb-12">
          <span className="text-7xl">{post.image}</span>
        </div>

        {/* Content */}
        <article className="prose max-w-none mb-12">
          <div
            className="text-foreground leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: post.content
                .replace(/<h2>/g, '<h2 class="text-3xl font-serif font-bold text-foreground mt-8 mb-4">')
                .replace(/<p>/g, '<p class="mb-4 text-muted-foreground">')
                .replace(/<ul>/g, '<ul class="list-disc list-inside mb-4 space-y-2 text-muted-foreground">')
                .replace(/<ol>/g, '<ol class="list-decimal list-inside mb-4 space-y-2 text-muted-foreground">')
                .replace(/<li>/g, '<li class="ml-4">')
                .replace(/<strong>/g, '<strong class="font-semibold text-foreground">')
            }}
          />
        </article>

        {/* Share and Like */}
        <div className="flex gap-4 py-6 border-t border-b border-border">
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              isLiked
                ? 'bg-accent/20 text-accent'
                : 'bg-muted text-foreground hover:bg-accent/20'
            }`}
          >
            <Heart size={20} className={isLiked ? 'fill-accent' : ''} />
            <span className="font-medium">{isLiked ? 'Liked' : 'Like'}</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted text-foreground hover:bg-accent/20 transition-colors">
            <Share2 size={20} />
            <span className="font-medium">Share</span>
          </button>
        </div>

        {/* Author Bio */}
        <div className="bg-muted rounded-xl p-8 my-12">
          <div className="flex gap-4">
            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
              <User size={32} className="text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground text-lg mb-1">{post.author}</h3>
              <p className="text-muted-foreground">
                Health and nutrition expert with years of experience in promoting sustainable living and healthy eating practices.
              </p>
            </div>
          </div>
        </div>

        {/* Related Posts */}
        {post.relatedPosts && post.relatedPosts.length > 0 && (
          <div className="my-12">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-8">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {post.relatedPosts.map((postId) => (
                <Link key={postId} href="#" className="bg-card rounded-lg border border-border hover:shadow-lg transition-shadow p-6">
                  <div className="text-sm text-accent font-medium mb-2">Health & Nutrition</div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">Related Article Title</h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">Short excerpt of the related article goes here.</p>
                  <div className="flex items-center text-accent font-medium gap-1">
                    <span>Read More</span>
                    <ArrowRight size={16} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="bg-primary text-primary-foreground rounded-xl p-8 my-12 text-center">
          <h3 className="text-2xl font-serif font-bold mb-4">Enjoying Our Content?</h3>
          <p className="mb-6 opacity-90">
            Subscribe to our newsletter for weekly recipes, health tips, and exclusive offers.
          </p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-lg bg-primary-foreground text-primary placeholder-muted-foreground focus:outline-none"
            />
            <Button className="bg-accent text-accent-foreground hover:bg-secondary">
              Subscribe
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
