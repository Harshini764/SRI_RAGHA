'use client'

import Link from 'next/link'
import { Mail, Phone, MapPin, Leaf } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-primary to-primary/90 text-primary-foreground mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Leaf size={24} className="text-primary-foreground" />
              <div>
                <div className="text-xl font-serif font-bold tracking-tight">Sri Ragha</div>
                <div className="text-xs font-semibold opacity-90 uppercase tracking-widest">Millet Hub</div>
              </div>
            </div>
            <p className="text-sm opacity-90 leading-relaxed">
              Premium organic millet products sourced directly from our heritage farms with sustainable practices.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-lg bg-primary-foreground/20 hover:bg-primary-foreground/30 flex items-center justify-center transition-colors">
                <span className="text-xs">f</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-primary-foreground/20 hover:bg-primary-foreground/30 flex items-center justify-center transition-colors">
                <span className="text-xs">in</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-primary-foreground/20 hover:bg-primary-foreground/30 flex items-center justify-center transition-colors">
                <span className="text-xs">tw</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4 font-serif">Shop</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/products" className="opacity-90 hover:opacity-100 transition-opacity">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/products?category=millet" className="opacity-90 hover:opacity-100 transition-opacity">
                  Millets
                </Link>
              </li>
              <li>
                <Link href="/blog" className="opacity-90 hover:opacity-100 transition-opacity">
                  Recipes & Tips
                </Link>
              </li>
              <li>
                <Link href="/contact" className="opacity-90 hover:opacity-100 transition-opacity">
                  Bulk Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-4 font-serif">Company</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/about" className="opacity-90 hover:opacity-100 transition-opacity">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/sustainability" className="opacity-90 hover:opacity-100 transition-opacity">
                  Sustainability
                </Link>
              </li>
              <li>
                <Link href="/blog" className="opacity-90 hover:opacity-100 transition-opacity">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="opacity-90 hover:opacity-100 transition-opacity">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4 font-serif">Connect With Us</h3>
            <div className="space-y-4 text-sm">
              <div className="flex gap-3 items-start">
                <Phone size={18} className="flex-shrink-0 mt-0.5 opacity-80" />
                <div>
                  <div className="font-medium">+91 9999 999 999</div>
                  <div className="text-xs opacity-80">Mon-Fri, 9am-6pm IST</div>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <Mail size={18} className="flex-shrink-0 mt-0.5 opacity-80" />
                <a href="mailto:hello@sriragha.com" className="opacity-90 hover:opacity-100 transition-opacity">
                  hello@sriragha.com
                </a>
              </div>
              <div className="flex gap-3 items-start">
                <MapPin size={18} className="flex-shrink-0 mt-0.5 opacity-80" />
                <div className="text-xs opacity-90">
                  <div>123 Farm Lane</div>
                  <div>Karnataka, India 560001</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm opacity-80">
              &copy; 2024 Sri Ragha Millet Hub. Nurturing heritage. Celebrating wellness.
            </p>
            <div className="flex gap-6 text-sm opacity-80">
              <Link href="/privacy" className="hover:opacity-100 transition-opacity">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:opacity-100 transition-opacity">
                Terms of Service
              </Link>
              <Link href="/shipping" className="hover:opacity-100 transition-opacity">
                Shipping & Returns
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
