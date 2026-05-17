'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { use, useState } from 'react'
import { Heart, Share2, Truck, Shield, RotateCcw } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
const PRODUCTS_DATA = {
  '1': {
    id: 1,
    name: 'Pearl Millet',
    price: 599,
    originalPrice: 799,
    rating: 4.8,
    reviews: 124,
    image: '🌾',
    category: 'Whole Grains',
    description: 'Rich in fiber and protein, perfect for daily nutrition. Our pearl millet is sourced from our organic farms and carefully processed to retain maximum nutritional value.',
    details: [
      'Pure organic pearl millet grains',
      'No additives or preservatives',
      'Rich in antioxidants and minerals',
      'High protein and fiber content',
      'Perfect for porridge, pilaf, and traditional dishes',
    ],
    nutritionPer100g: {
      calories: 378,
      protein: '11g',
      carbs: '67g',
      fat: '4g',
      fiber: '2.3g',
    },
    sizes: [
      { size: '500g', price: 299 },
      { size: '1kg', price: 549 },
      { size: '5kg', price: 2399 },
    ],
    benefits: [
      'Supports digestive health',
      'Boosts bone strength',
      'Manages blood sugar levels',
      'Aids weight management',
      'Natural energy boost',
    ],
  },
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> | { id: string } }) {
  const { addItem } = useCart()
  const resolvedParams = use(params as Promise<{ id: string }>)
  const product = PRODUCTS_DATA[resolvedParams.id] || PRODUCTS_DATA['1']
  const [selectedSize, setSelectedSize] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)

  return (
    <main className="min-h-screen">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <div className="flex gap-2 text-sm text-muted-foreground mb-8">
          <a href="/" className="hover:text-foreground">Home</a>
          <span>/</span>
          <a href="/products" className="hover:text-foreground">Products</a>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div>
            <div className="bg-gradient-to-br from-accent/20 to-secondary/20 rounded-2xl h-96 md:h-full min-h-96 flex items-center justify-center sticky top-24">
              <span className="text-7xl md:text-8xl">{product.image}</span>
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-6">
              <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-accent text-lg">★</span>
                  ))}
                </div>
                <span className="text-foreground font-medium">{product.rating}</span>
                <span className="text-muted-foreground">({product.reviews} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-4 mb-8">
                <span className="text-4xl font-bold text-accent">₹{product.sizes[selectedSize].price}</span>
                <span className="text-xl text-muted-foreground line-through">₹{product.originalPrice}</span>
                <span className="text-sm bg-accent/20 text-accent px-3 py-1 rounded-full">
                  Save ₹{product.originalPrice - product.sizes[selectedSize].price}
                </span>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-8">
                {product.description}
              </p>
            </div>

            {/* Size Selection */}
            <div className="mb-8">
              <h3 className="font-semibold text-foreground mb-4">Select Size</h3>
              <div className="grid grid-cols-3 gap-3">
                {product.sizes.map((size, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedSize(idx)}
                    className={`py-3 rounded-lg border-2 transition-all ${
                      selectedSize === idx
                        ? 'border-accent bg-accent/10'
                        : 'border-border hover:border-accent/50'
                    }`}
                  >
                    <div className="font-medium text-foreground">{size.size}</div>
                    <div className="text-sm text-muted-foreground">₹{size.price}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <h3 className="font-semibold text-foreground mb-4">Quantity</h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-border rounded hover:bg-muted transition-colors"
                >
                  −
                </button>
                <span className="text-lg font-semibold text-foreground w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border border-border rounded hover:bg-muted transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-8">
              <Button
                type="button"
                size="lg"
                className="flex-1 bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground"
                onClick={() => {
                  addItem({
                    id: product.id,
                    name: product.name,
                    price: product.sizes[selectedSize].price,
                    quantity,
                    size: product.sizes[selectedSize].size,
                    image: typeof product.image === 'string' && product.image.endsWith('.png') ? product.image : undefined,
                  })
                  toast({
                    title: 'Added to cart',
                    description: `${product.name} (${product.sizes[selectedSize].size}) added to cart.`,
                  })
                }}
              >
                Add to Cart
              </Button>
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`w-14 h-14 rounded-lg border-2 flex items-center justify-center transition-colors ${
                  isWishlisted
                    ? 'border-accent bg-accent/10'
                    : 'border-border hover:border-accent/50'
                }`}
              >
                <Heart size={24} className={isWishlisted ? 'fill-accent text-accent' : 'text-muted-foreground'} />
              </button>
              <button className="w-14 h-14 rounded-lg border-2 border-border hover:border-accent/50 flex items-center justify-center transition-colors">
                <Share2 size={24} className="text-muted-foreground" />
              </button>
            </div>

            {/* Benefits */}
            <div className="space-y-3 p-6 bg-muted rounded-xl mb-8">
              <div className="flex gap-3">
                <Truck className="text-accent flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Free Delivery</p>
                  <p className="text-sm text-muted-foreground">On orders above ₹500</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Shield className="text-accent flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground">100% Authentic</p>
                  <p className="text-sm text-muted-foreground">Directly from our farms</p>
                </div>
              </div>
              <div className="flex gap-3">
                <RotateCcw className="text-accent flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground">30-Day Returns</p>
                  <p className="text-sm text-muted-foreground">Money-back guarantee</p>
                </div>
              </div>
            </div>

            {/* Nutrition Info */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Nutrition Facts (per 100g)</h3>
              <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                {Object.entries(product.nutritionPer100g).map(([key, value]) => (
                  <div key={key}>
                    <p className="text-sm text-muted-foreground capitalize">{key}</p>
                    <p className="font-semibold text-foreground">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mt-20 py-12 border-t border-border">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-8">Health Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {product.benefits.map((benefit, i) => (
              <div key={i} className="text-center">
                <div className="bg-accent/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">✓</span>
                </div>
                <p className="font-medium text-foreground">{benefit}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-12 py-12 border-t border-border">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-8">Customer Reviews</h2>
          <div className="space-y-6">
            {[
              {
                author: 'Priya M.',
                rating: 5,
                date: '2 weeks ago',
                text: 'Excellent quality millet! Very fresh and the packaging is perfect. Highly recommended.',
              },
              {
                author: 'Rajesh K.',
                rating: 5,
                date: '1 month ago',
                text: 'Great product. Tastes authentic and the nutrition value is as described. Will buy again.',
              },
            ].map((review, i) => (
              <div key={i} className="p-6 bg-card rounded-lg border border-border">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold text-foreground">{review.author}</p>
                    <p className="text-sm text-muted-foreground">{review.date}</p>
                  </div>
                  <div className="flex">
                    {[...Array(review.rating)].map((_, i) => (
                      <span key={i} className="text-accent">★</span>
                    ))}
                  </div>
                </div>
                <p className="text-foreground">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
