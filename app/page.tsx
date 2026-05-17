'use client'

import { useEffect, useState } from 'react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Leaf, Zap, Heart } from 'lucide-react'
import Image from 'next/image'

const heroSlides = [
  {
    src: '/assets/Jowar.png',
    title: 'Jowar Laddu',
    caption: 'Wholesome millet energy for every meal',
  },
  {
    src: '/assets/Ragi.png',
    title: 'Ragi Laddu',
    caption: 'Nutritious and naturally sweet',
  },
  {
    src: '/assets/Dryfruit.png',
    title: 'Dry Fruits Laddu',
    caption: 'Premium nutty flavor packed with nutrition',
  },
]

const bestSellers = [
  {
    name: 'Ragi Laddu',
    image: '/assets/Ragi.png',
    price: '₹175',
    description: 'Our top-selling traditional millet laddu made with ghee, jaggery, and nuts.',
  },
  {
    name: 'Jowar Laddu',
    image: '/assets/Jowar.png',
    price: '₹200',
    description: 'A customer favorite with perfect texture, energy, and rich flavor.',
  },
  {
    name: 'Dry Fruits Laddu',
    image: '/assets/Dryfruit.png',
    price: '₹250',
    description: 'Premium dry fruit mix for an indulgent and nutritious snack.',
  },
]

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length)
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section with Warm Golden Aesthetic */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-background via-background to-accent/10 overflow-hidden">
        <div className="absolute -left-12 top-20 h-20 w-20 rounded-full bg-accent/20 blur-3xl animate-float-slow" />
        <div className="absolute right-10 top-24 h-14 w-14 rounded-full bg-secondary/30 blur-2xl animate-pulse" />
        <div className="absolute left-1/2 top-10 h-16 w-16 -translate-x-1/2 rounded-full bg-primary/20 animate-float-slow" />
        <div className="absolute right-20 bottom-24 h-8 w-8 rounded-full bg-accent/30 animate-pulse" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block bg-accent/20 border border-accent/30 text-primary px-4 py-2 rounded-full text-sm font-medium">
                ✓ 100% Organic & Sustainably Sourced
              </div>
              
              <div>
                <h1 className="text-6xl lg:text-7xl font-serif font-bold text-foreground mb-4 leading-tight">
                  Pure <span className="text-accent">Millet</span> Goodness
                </h1>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
                  Ancient grains reimagined for modern wellness. Experience the warmth and nutrition of Sri Ragha's premium millet collection, sourced directly from our heritage farms.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/products">
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground shadow-lg">
                    Shop Collection
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" size="lg" className="border-accent text-primary hover:bg-accent/10">
                    Our Heritage
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-accent">50+</p>
                  <p className="text-sm text-muted-foreground">Years of Farming</p>
                </div>
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-accent">100%</p>
                  <p className="text-sm text-muted-foreground">Organic Certified</p>
                </div>
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-accent">5000+</p>
                  <p className="text-sm text-muted-foreground">Happy Customers</p>
                </div>
              </div>
            </div>

            <div className="relative h-96 lg:h-full min-h-96 rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary/20 to-accent/20 border-2 border-accent/30">
              <Image
                src={heroSlides[activeSlide].src}
                alt={heroSlides[activeSlide].title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-black/10" />
              <div className="absolute bottom-8 left-8 text-white max-w-xs">
                <p className="text-sm uppercase tracking-[0.3em] text-accent font-semibold mb-2">
                  {heroSlides[activeSlide].title}
                </p>
                <h2 className="text-4xl font-serif font-bold leading-tight">
                  {heroSlides[activeSlide].caption}
                </h2>
              </div>
              <div className="absolute bottom-6 right-6 flex items-center gap-2">
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all ${index === activeSlide ? 'bg-accent' : 'bg-white/50'}`}
                    aria-label={`Show slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Premium Features */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-background to-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">Why Sri Ragha</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Crafted with Care & Expertise
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every product embodies our commitment to quality, sustainability, and your wellbeing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Leaf,
                title: '100% Certified Organic',
                description: 'Cultivated without synthetic pesticides or fertilizers. Pure nature, pure health.',
              },
              {
                icon: Zap,
                title: 'Nutrient Dense Superfoods',
                description: 'Rich in fiber, minerals, and natural energy for sustained wellness throughout your day.',
              },
              {
                icon: Heart,
                title: 'Regenerative Farming',
                description: 'We build soil health and biodiversity while honoring the land for future generations.',
              },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <div key={i} className="group bg-card rounded-2xl p-8 border border-border hover:border-accent/50 transition-all hover:shadow-lg">
                  <div className="bg-accent/15 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/25 transition-colors">
                    <Icon className="text-accent" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Products Showcase */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">Best Sellers</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Our Top Selling Millets
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These are the fan favorites our customers keep coming back for.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {bestSellers.map((product, i) => (
              <div key={i} className="group relative bg-card rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-border hover:border-accent/50">
                <div className="absolute top-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-accent shadow-md animate-float-short">
                  <Heart className="h-5 w-5" />
                </div>
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-2">Best seller</p>
                    <h3 className="text-3xl font-bold leading-tight">{product.name}</h3>
                  </div>
                </div>
                <div className="p-8 space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-accent">{product.price}</span>
                    <Button className="bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground transition-all">
                      Shop Now
                      <ArrowRight className="ml-2" size={18} />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link href="/products">
              <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/5">
                Explore Full Collection
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial/Social Proof Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl mx-4 sm:mx-6 lg:mx-8">
        <div className="max-w-4xl mx-auto text-center px-4">
          <p className="text-lg text-muted-foreground mb-6 italic">
            "Sri Ragha's millet has transformed our family's health. We've noticed improved digestion, sustained energy, and the taste is absolutely authentic. This is real, honest agriculture."
          </p>
          <p className="font-semibold text-foreground">Priya Sharma, Delhi</p>
          <div className="flex justify-center gap-1 mt-4">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-accent text-lg">★</span>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary to-accent/80 text-primary-foreground rounded-3xl p-8 md:p-16 text-center space-y-6">
            <div>
              <span className="inline-block bg-primary-foreground/20 text-primary-foreground px-4 py-1 rounded-full text-sm font-medium mb-4">
                Newsletter
              </span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
                Wellness Insights & Exclusive Offers
              </h2>
              <p className="text-lg opacity-90 max-w-2xl mx-auto">
                Receive weekly recipes, nutrition tips, and special member-only discounts. Join our growing community of health-conscious customers.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-4">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-3 rounded-lg bg-primary-foreground text-primary placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <Button className="bg-accent text-accent-foreground hover:bg-secondary shadow-lg">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
