'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useState, useMemo } from 'react'
import { Filter, Star, ShoppingCart, X, ChevronDown, ChevronUp } from 'lucide-react'
import Image from 'next/image'
import { useCart } from '@/lib/cart-context'
import { toast } from '@/hooks/use-toast'

const PRODUCT_CATEGORIES = [
  {
    id: 'laddus',
    name: 'Laddus',
    description: 'Homemade millet laddus crafted with pure ghee and organic jaggery',
    products: [
      { id: 1, name: 'Ragi Laddu', quantity: '250 gms', price: 175, benefits: ['High Calcium', 'Energy Booster', 'Organic'], color: 'from-orange-200 to-red-300', dietary: ['gluten-free'], bestseller: true ,image:'Ragi.png'},
      { id: 2, name: 'Jowar Laddu', quantity: '250 gms', price: 200, benefits: ['Protein Rich', 'Iron Boost', 'Natural'], color: 'from-yellow-200 to-amber-300', dietary: ['gluten-free', 'vegan'], bestseller: true, image: 'Jowar.png' },
      { id: 3, name: 'Dry Fruits Laddu', quantity: '250 gms', price: 250, benefits: ['Premium', 'Nutrient Dense', 'Tasty'], color: 'from-amber-200 to-yellow-300', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Dryfruit.png' },
      { id: 4, name: 'Flax Seeds Laddu', quantity: '250 gms', price: 150, benefits: ['High Omega-3', 'Health Booster', 'Organic'], color: 'from-yellow-100 to-amber-200', dietary: ['gluten-free', 'vegan', 'no-sugar'], bestseller: false, image: 'Flax seeds.png' },
      { id: 5, name: 'Urad Dal Laddu (Sunnundalu)', quantity: '250 gms', price: 200, benefits: ['Protein Rich', 'Traditional', 'Nutritious'], color: 'from-red-200 to-orange-300', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Urad dal.png' },
      { id: 6, name: 'Multi Millet Laddu', quantity: '250 gms', price: 200, benefits: ['Super Grain', 'Balanced', 'Healthy'], color: 'from-orange-100 to-yellow-200', dietary: ['gluten-free', 'vegan'], bestseller: true,image:'Ragi.png' },
      { id: 7, name: 'Rice Bran Laddu', quantity: '250 gms', price: 175, benefits: ['Fiber Rich', 'Antioxidant', 'Pure'], color: 'from-amber-100 to-orange-200', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Ricebrand.png' },
      { id: 8, name: 'Korra Laddu', quantity: '250 gms', price: 200, benefits: ['Gluten Free', 'Tasty', 'Organic'], color: 'from-yellow-200 to-orange-200', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Korra.png' },
      { id: 9, name: 'Gond Laddu', quantity: '250 gms', price: 225, benefits: ['Traditional', 'Premium', 'Nutritious'], color: 'from-orange-200 to-amber-300', dietary: ['vegan'], bestseller: false, image: 'Gond.png' },
    ]
  },
  {
    id: 'sweets',
    name: 'Sweets',
    description: 'Homemade sweets made with pure ghee and organic jaggery - no preservatives',
    products: [
      { id: 20, name: 'Kajjikayalu', quantity: '250 gms', price: 200, benefits: ['Traditional', 'Tasty', 'Premium'], color: 'from-red-200 to-orange-300', dietary: [], bestseller: true, image: 'Kajikayalu.jpeg' },
      { id: 21, name: 'Arisalu', quantity: '250 gms', price: 150, benefits: ['Classic', 'Organic', 'Homemade'], color: 'from-orange-200 to-yellow-300', dietary: [], bestseller: true ,image:'Arisalu.jpeg'},
      { id: 22, name: 'Peanut Chikki', quantity: '250 gms', price: 125, benefits: ['Crunchy', 'Protein Boost', 'Tasty'], color: 'from-yellow-100 to-amber-200', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Penaut chikki.png'},
      { id: 23, name: 'Nuvvula Chikki', quantity: '250 gms', price: 125, benefits: ['Sesame Rich', 'Calcium Boost', 'Natural'], color: 'from-amber-100 to-orange-200', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Sesame chikki.png'},
      { id: 24, name: 'Cashew Chikki', quantity: '250 gms', price: 250, benefits: ['Premium', 'Luxury', 'Crunchy'], color: 'from-orange-300 to-red-300', dietary: ['gluten-free', 'vegan'], bestseller: false ,image:'Cashew Chikki.jpeg'},
      { id: 25, name: 'Dry Fruits Chikki', quantity: '250 gms', price: 200, benefits: ['Premium Mix', 'Nutrient Rich', 'Luxury'], color: 'from-amber-200 to-orange-300', dietary: ['gluten-free', 'vegan'], bestseller: false,image:'DryFruit Chikki.jpeg'},
    ]
  },
  {
    id: 'savouries',
    name: 'Savouries',
    description: 'Crispy and delicious savory snacks made with authentic recipes',
    products: [
      { id: 40, name: 'Ragi Chekkalu', quantity: '250 gms', price: 150, benefits: ['Crispy', 'Protein Rich', 'Tasty'], color: 'from-orange-200 to-red-300', dietary: ['gluten-free', 'vegan'], bestseller: true, image: 'Ragi Chakkalu.png' },
      { id: 41, name: 'Jonna Chekkalu', quantity: '250 gms', price: 150, benefits: ['Crunchy', 'Authentic', 'Organic'], color: 'from-yellow-200 to-amber-300', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Jonna Chakkalu.jpeg'},
      { id: 42, name: 'Korra Chekkalu', quantity: '250 gms', price: 150, benefits: ['Gluten Free', 'Crispy', 'Tasty'], color: 'from-amber-200 to-yellow-300', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Korra Chakkalu.jpeg'},
      { id: 43, name: 'Biyyam Chekkalu', quantity: '250 gms', price: 125, benefits: ['Rice Based', 'Light', 'Healthy'], color: 'from-yellow-100 to-amber-200', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Chakkalu.png' },
      { id: 44, name: 'Ragi Chekralu', quantity: '250 gms', price: 125, benefits: ['Crunchy', 'Traditional', 'Pure'], color: 'from-red-100 to-orange-200', dietary: ['gluten-free', 'vegan'], bestseller: false ,image:'Raagi Chekkralu.jpeg'},
      { id: 45, name: 'Jonna Chekralu', quantity: '250 gms', price: 125, benefits: ['Crispy', 'Organic', 'Tasty'], color: 'from-yellow-100 to-orange-200', dietary: ['gluten-free', 'vegan'], bestseller: false ,image:'Jonna Chekkralu.jpeg'},
      { id: 46, name: 'Korra Chekralu', quantity: '250 gms', price: 125, benefits: ['Gluten Free', 'Authentic', 'Pure'], color: 'from-amber-100 to-yellow-200', dietary: ['gluten-free', 'vegan'], bestseller: false ,image:'Korra Chekkralu.png'},
      { id: 47, name: 'Biyyam Chekralu', quantity: '250 gms', price: 125, benefits: ['Rice Based', 'Crunchy', 'Natural'], color: 'from-orange-100 to-amber-200', dietary: ['gluten-free', 'vegan'], bestseller: false ,image:'Beyam Chekralu.jpeg'},
      { id: 48, name: 'Chekka Pakodi', quantity: '250 gms', price: 125, benefits: ['Spicy', 'Crunchy', 'Tasty'], color: 'from-red-200 to-orange-300', dietary: ['gluten-free', 'vegan'], bestseller: false ,image:'Chekka Pakkodi.jpeg'},
    ]
  },
  {
    id: 'flours',
    name: 'Flours & Ravas',
    description: 'Premium flours and semolina for everyday cooking',
    products: [
      { id: 60, name: 'Jowar Flour', quantity: '500 gms', price: 50, benefits: ['Gluten Free', 'Protein Rich', 'Versatile'], color: 'from-yellow-200 to-amber-300', dietary: ['gluten-free', 'vegan'], bestseller: true ,image:'Jowar Flour.png'},
      { id: 61, name: 'Jowar Upma Rava', quantity: '500 gms', price: 60, benefits: ['Easy Cook', 'Nutritious', 'Authentic'], color: 'from-yellow-100 to-orange-200', dietary: ['gluten-free', 'vegan'], bestseller: false ,image:'Jowar Upma Rava.png'},
      { id: 62, name: 'Jowar Idly Rava', quantity: '500 gms', price: 60, benefits: ['Soft', 'Protein Boost', 'Pure'], color: 'from-orange-200 to-yellow-200', dietary: ['gluten-free', 'vegan'], bestseller: false ,image:'Jowar idly rava.png'},
      { id: 63, name: 'Ragi Flour', quantity: '500 gms', price: 40, benefits: ['High Calcium', 'Nutritious', 'Pure'], color: 'from-orange-200 to-red-300', dietary: ['gluten-free', 'vegan'], bestseller: true ,image:'Ragi Flour.png'},
      { id: 64, name: 'Ragi Upma Rava', quantity: '500 gms', price: 55, benefits: ['Energy Booster', 'Tasty', 'Healthy'], color: 'from-red-100 to-orange-200', dietary: ['gluten-free', 'vegan'], bestseller: false ,image:'Ragi Upma Rava.png'},
      { id: 65, name: 'Ragi Idly Rava', quantity: '500 gms', price: 55, benefits: ['Soft', 'Calcium Rich', 'Organic'], color: 'from-orange-100 to-amber-200', dietary: ['gluten-free', 'vegan'], bestseller: false,image:'Ragi Idly Rava.png' },
    ]
  },
  {
    id: 'seeds',
    name: 'Roasted Seeds',
    description: 'Premium roasted seeds packed with nutrition',
    products: [
      { id: 80, name: 'Roasted Flax Seeds', quantity: '500 gms', price: 300, benefits: ['Omega-3 Rich', 'Super Food', 'Premium'], color: 'from-amber-200 to-yellow-300', dietary: ['gluten-free', 'vegan', 'no-sugar'], bestseller: false ,image:'Flax.jpeg'},
    ]
  }
]

function FilterSection({ title, children, isOpen, onToggle }) {
  return (
    <div className="border-b border-border/50 py-4 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between text-foreground hover:text-accent transition-colors py-2"
      >
        <h4 className="text-sm font-serif font-bold uppercase tracking-wide">{title}</h4>
        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>
      {isOpen && <div className="mt-4 space-y-3">{children}</div>}
    </div>
  )
}

export default function ProductsPage() {
  const { addItem } = useCart()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const [priceRange, setPriceRange] = useState([0, 350])
  const [selectedDietary, setSelectedDietary] = useState<string[]>([])
  const [bestsellersOnly, setBestsellersOnly] = useState(false)
  const [sortBy, setSortBy] = useState('featured')
  const [openSections, setOpenSections] = useState({
    categories: true,
    price: true,
    dietary: true,
    bestsellers: true
  })

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }))
  }

  const allProducts = selectedCategory === 'all' 
    ? PRODUCT_CATEGORIES.flatMap(cat => cat.products)
    : PRODUCT_CATEGORIES.find(cat => cat.id === selectedCategory)?.products || []

  const filteredProducts = useMemo(() => {
    let filtered = allProducts.filter(product => {
      const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1]
      const dietaryMatch = selectedDietary.length === 0 || selectedDietary.some(d => product.dietary.includes(d))
      const bestsellersMatch = !bestsellersOnly || product.bestseller
      return priceMatch && dietaryMatch && bestsellersMatch
    })

    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'bestsellers') {
      filtered.sort((a, b) => (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0))
    }

    return filtered
  }, [allProducts, priceRange, selectedDietary, bestsellersOnly, sortBy])

  const toggleDietary = (dietary: string) => {
    setSelectedDietary(prev =>
      prev.includes(dietary)
        ? prev.filter(d => d !== dietary)
        : [...prev, dietary]
    )
  }

  const clearFilters = () => {
    setPriceRange([0, 350])
    setSelectedDietary([])
    setBestsellersOnly(false)
    setSortBy('featured')
  }

  const activeFiltersCount = (priceRange[1] !== 350 || priceRange[0] !== 0 ? 1 : 0) + selectedDietary.length + (bestsellersOnly ? 1 : 0)

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="bg-gradient-to-br from-accent/40 via-background to-primary/20 py-16 md:py-24 relative overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(circle at 20% 50%, oklch(0.6 0.18 60) 0%, transparent 50%)'}}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="space-y-4">
            <p className="text-accent font-serif text-lg font-semibold">Sri Ragha Millet Hub</p>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground leading-tight">
              Our Premium Collection
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Handcrafted with pure ghee and organic jaggery. No preservatives—just pure goodness.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          <aside className="hidden lg:block">
            <div className="sticky top-28 h-[calc(100vh-7rem)] flex flex-col">
              <div className="flex-1 overflow-y-auto pr-3 space-y-2">
                <div className="mb-2">
                  <h3 className="text-lg font-serif font-bold text-foreground">Filters</h3>
                  {activeFiltersCount > 0 && (
                    <p className="text-xs text-accent font-semibold mt-1">{activeFiltersCount} Active</p>
                  )}
                </div>

                <div className="bg-card rounded-2xl border border-border/50 p-5">
                  <FilterSection 
                    title="Categories" 
                    isOpen={openSections.categories}
                    onToggle={() => toggleSection('categories')}
                  >
                    <div className="space-y-2">
                      <button
                        onClick={() => setSelectedCategory('all')}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-all font-medium text-sm ${
                          selectedCategory === 'all'
                            ? 'bg-accent text-accent-foreground'
                            : 'text-foreground hover:bg-accent/10'
                        }`}
                      >
                        All Products
                      </button>
                      {PRODUCT_CATEGORIES.map(cat => (
                        <button
                          key={cat.id}
                          onClick={() => setSelectedCategory(cat.id)}
                          className={`w-full text-left px-3 py-2 rounded-lg transition-all font-medium text-sm ${
                            selectedCategory === cat.id
                              ? 'bg-accent text-accent-foreground'
                              : 'text-foreground hover:bg-accent/10'
                          }`}
                        >
                          {cat.name}
                        </button>
                      ))}
                    </div>
                  </FilterSection>
                </div>

                <div className="bg-card rounded-2xl border border-border/50 p-5">
                  <FilterSection 
                    title="Price Range" 
                    isOpen={openSections.price}
                    onToggle={() => toggleSection('price')}
                  >
                    <div className="space-y-4">
                      <div className="flex justify-between text-sm font-bold text-foreground">
                        <span>₹{priceRange[0]}</span>
                        <span>₹{priceRange[1]}</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="350"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                        className="w-full h-2 rounded-lg bg-accent/20 accent-accent cursor-pointer"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input 
                          type="number" 
                          min="0" 
                          max="350" 
                          value={priceRange[0]} 
                          onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])} 
                          className="px-3 py-2 border border-border rounded-lg text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50" 
                          placeholder="Min" 
                        />
                        <input 
                          type="number" 
                          min="0" 
                          max="350" 
                          value={priceRange[1]} 
                          onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 350])} 
                          className="px-3 py-2 border border-border rounded-lg text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50" 
                          placeholder="Max" 
                        />
                      </div>
                    </div>
                  </FilterSection>
                </div>

                <div className="bg-card rounded-2xl border border-border/50 p-5">
                  <FilterSection 
                    title="Dietary Options" 
                    isOpen={openSections.dietary}
                    onToggle={() => toggleSection('dietary')}
                  >
                    <div className="space-y-3">
                      {[
                        { id: 'gluten-free', label: 'Gluten Free', icon: '🌾' },
                        { id: 'vegan', label: 'Vegan', icon: '🌱' },
                        { id: 'no-sugar', label: 'No Added Sugar', icon: '✨' }
                      ].map(diet => (
                        <label key={diet.id} className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={selectedDietary.includes(diet.id)}
                            onChange={() => toggleDietary(diet.id)}
                            className="w-4 h-4 rounded accent-accent cursor-pointer"
                          />
                          <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                            {diet.icon} {diet.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </FilterSection>
                </div>

                <div className="bg-gradient-to-br from-accent/20 to-primary/10 rounded-2xl border border-accent/30 p-5">
                  <FilterSection 
                    title="Special" 
                    isOpen={openSections.bestsellers}
                    onToggle={() => toggleSection('bestsellers')}
                  >
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={bestsellersOnly}
                        onChange={(e) => setBestsellersOnly(e.target.checked)}
                        className="w-4 h-4 rounded accent-accent cursor-pointer"
                      />
                      <span className="text-sm font-bold text-foreground">⭐ Bestsellers Only</span>
                    </label>
                  </FilterSection>
                </div>
              </div>

              {activeFiltersCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="mt-4 w-full px-4 py-3 text-sm font-semibold text-accent border border-accent/50 rounded-lg hover:bg-accent/10 transition-colors"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          </aside>

          <div className="lg:col-span-4">
            <div className="lg:hidden mb-8">
              <button
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="flex items-center justify-between w-full px-5 py-4 bg-accent/15 text-foreground rounded-xl hover:bg-accent/25 transition-all font-semibold border border-accent/30"
              >
                <span className="flex items-center gap-2">
                  <Filter size={20} />
                  Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
                </span>
                <ChevronDown size={20} className={`transition-transform ${showMobileFilters ? 'rotate-180' : ''}`} />
              </button>

              {showMobileFilters && (
                <div className="mt-4 bg-card rounded-2xl border border-border p-6 space-y-6 max-h-96 overflow-y-auto">
                  <div>
                    <h4 className="font-serif font-bold text-foreground mb-3">Categories</h4>
                    <div className="space-y-2">
                      <button
                        onClick={() => {
                          setSelectedCategory('all')
                          setShowMobileFilters(false)
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedCategory === 'all'
                            ? 'bg-accent text-accent-foreground'
                            : 'bg-accent/10 text-foreground'
                        }`}
                      >
                        All Products
                      </button>
                      {PRODUCT_CATEGORIES.map(cat => (
                        <button
                          key={cat.id}
                          onClick={() => {
                            setSelectedCategory(cat.id)
                            setShowMobileFilters(false)
                          }}
                          className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                            selectedCategory === cat.id
                              ? 'bg-accent text-accent-foreground'
                              : 'bg-accent/10 text-foreground'
                          }`}
                        >
                          {cat.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-serif font-bold text-foreground mb-3">Price: ₹{priceRange[0]} - ₹{priceRange[1]}</h4>
                    <input
                      type="range"
                      min="0"
                      max="350"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full accent-accent"
                    />
                    <div className="grid grid-cols-2 gap-2 mt-3">
                      <input 
                        type="number" 
                        min="0" 
                        max="350" 
                        value={priceRange[0]} 
                        onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])} 
                        className="px-3 py-2 border border-border rounded-lg text-sm bg-background text-foreground" 
                        placeholder="Min" 
                      />
                      <input 
                        type="number" 
                        min="0" 
                        max="350" 
                        value={priceRange[1]} 
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 350])} 
                        className="px-3 py-2 border border-border rounded-lg text-sm bg-background text-foreground" 
                        placeholder="Max" 
                      />
                    </div>
                  </div>

                  <div>
                    <h4 className="font-serif font-bold text-foreground mb-3">Dietary</h4>
                    <div className="space-y-2">
                      {[
                        { id: 'gluten-free', label: 'Gluten Free', icon: '🌾' },
                        { id: 'vegan', label: 'Vegan', icon: '🌱' },
                        { id: 'no-sugar', label: 'No Added Sugar', icon: '✨' }
                      ].map(diet => (
                        <label key={diet.id} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedDietary.includes(diet.id)}
                            onChange={() => toggleDietary(diet.id)}
                            className="w-4 h-4 rounded accent-accent"
                          />
                          <span className="text-sm font-medium text-foreground">{diet.icon} {diet.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer p-3 bg-gradient-to-br from-accent/20 to-primary/10 rounded-lg">
                    <input
                      type="checkbox"
                      checked={bestsellersOnly}
                      onChange={(e) => setBestsellersOnly(e.target.checked)}
                      className="w-4 h-4 rounded accent-accent"
                    />
                    <span className="text-sm font-bold text-foreground">⭐ Bestsellers Only</span>
                  </label>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between mb-8 pb-6 border-b border-border/50">
              <div>
                <p className="text-sm text-muted-foreground">
                  Showing <span className="font-bold text-foreground">{filteredProducts.length}</span> products
                </p>
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-border rounded-lg bg-card text-foreground text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent/50"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="bestsellers">Bestsellers</option>
              </select>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map(product => (
                  <div key={product.id} className="group">
                    <div className={`relative bg-gradient-to-br ${product.color} rounded-2xl p-8 h-80 overflow-hidden mb-4 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex flex-col items-center justify-center`}>
                      {product.bestseller && (
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full z-10">
                          <span className="text-xs font-bold text-foreground">⭐ Bestseller</span>
                        </div>
                      )}
                      {product.image && (
                        <img 
                          src={`/assets/${product.image}`} 
                          alt={product.name} 
                          className="absolute inset-0 w-full h-full object-cover rounded-2xl" 
                        />
                      )}
                      {!product.image && <div className="text-8xl mb-4">🛢️</div>}
                      <p className={`text-center text-sm font-semibold text-foreground/80 ${product.image ? 'absolute bottom-4 left-1/2 transform -translate-x-1/2' : ''}`}>{product.quantity}</p>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <h3 className="text-lg font-serif font-bold text-foreground mb-1 flex items-center gap-2">
                          {product.image && <img src={`/assets/${product.image}`} alt="" className="w-6 h-6 object-cover rounded" />}
                          {product.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">{product.quantity}</p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-accent">₹{product.price}</span>
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={16} className="fill-accent text-accent" />
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {product.benefits.slice(0, 2).map((benefit, i) => (
                          <span key={i} className="text-xs px-2 py-1 bg-accent/15 text-accent rounded-full font-medium">
                            {benefit}
                          </span>
                        ))}
                        {product.benefits.length > 2 && (
                          <span className="text-xs px-2 py-1 bg-accent/15 text-accent rounded-full font-medium">
                            +{product.benefits.length - 2}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          addItem({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            quantity: 1,
                            size: 'Regular',
                            image: product.image,
                          })
                          toast({
                            title: 'Added to cart',
                            description: `${product.name} has been added to your cart.`,
                          })
                        }}
                        className="w-full py-3 bg-accent text-accent-foreground rounded-xl font-semibold hover:shadow-lg transition-all transform hover:scale-105"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground mb-4">No products found matching your filters.</p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-3 bg-accent text-accent-foreground rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
