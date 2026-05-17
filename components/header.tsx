'use client'

import Link from 'next/link'
import { ShoppingCart, Search, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/cart-context'
import Image from 'next/image'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { items } = useCart()

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-accent/20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 group">
            <Image
              src="/logo.png"
              alt="Sri Ragha Millet Hub"
              width={240}
              height={80}
              className="h-20 w-auto group-hover:scale-105 transition-transform duration-200"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8 items-center">
            <Link href="/products" className="text-foreground hover:text-accent font-medium transition-colors duration-200">
              Products
            </Link>
            <Link href="/blog" className="text-foreground hover:text-accent font-medium transition-colors duration-200">
              Recipes & Tips
            </Link>
            <Link href="/about" className="text-foreground hover:text-accent font-medium transition-colors duration-200">
              Our Story
            </Link>
            <Link href="/contact" className="text-foreground hover:text-accent font-medium transition-colors duration-200">
              Contact
            </Link>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <button className="hidden sm:flex p-2 hover:bg-accent/10 rounded-lg transition-colors">
              <Search size={20} className="text-foreground" />
            </button>
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative hover:bg-accent/10">
                <ShoppingCart size={20} className="text-foreground" />
                <span className="absolute top-0 right-0 bg-accent text-accent-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {items.length}
                </span>
              </Button>
            </Link>
            <Link href="/login" className="hidden sm:inline">
              <Button className="bg-accent/20 text-accent hover:bg-accent/30 border border-accent/30 font-medium">
                Sign In
              </Button>
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-accent/10 rounded-lg transition-colors"
            >
              {isOpen ? (
                <X size={24} className="text-foreground" />
              ) : (
                <Menu size={24} className="text-foreground" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden py-4 border-t border-accent/20 space-y-2 bg-background/50 backdrop-blur">
            <Link href="/products" className="block px-4 py-2 text-foreground hover:bg-accent/10 hover:text-accent rounded font-medium transition-colors">
              Products
            </Link>
            <Link href="/blog" className="block px-4 py-2 text-foreground hover:bg-accent/10 hover:text-accent rounded font-medium transition-colors">
              Recipes & Tips
            </Link>
            <Link href="/about" className="block px-4 py-2 text-foreground hover:bg-accent/10 hover:text-accent rounded font-medium transition-colors">
              Our Story
            </Link>
            <Link href="/contact" className="block px-4 py-2 text-foreground hover:bg-accent/10 hover:text-accent rounded font-medium transition-colors">
              Contact
            </Link>
            <Link href="/login" className="block px-4 py-2 text-foreground hover:bg-accent/10 hover:text-accent rounded font-medium transition-colors">
              Sign In
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
