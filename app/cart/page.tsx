'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/cart-context'
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react'

export default function CartPage() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart()

  const subtotal = total
  const shipping = subtotal > 500 ? 0 : 100
  const tax = Math.round(subtotal * 0.05)
  const finalTotal = subtotal + shipping + tax

  if (items.length === 0) {
    return (
      <main className="min-h-screen">
        <Header />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Breadcrumb */}
          <div className="flex gap-2 text-sm text-muted-foreground mb-12">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <span className="text-foreground">Cart</span>
          </div>

          {/* Empty Cart */}
          <div className="text-center py-20">
            <div className="text-6xl mb-6">🛒</div>
            <h1 className="text-3xl font-serif font-bold text-foreground mb-3">Your Cart is Empty</h1>
            <p className="text-muted-foreground mb-8">Start shopping and discover our finest millet products.</p>
            <Link href="/products">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>

        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <div className="flex gap-2 text-sm text-muted-foreground mb-12">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <span>/</span>
          <span className="text-foreground">Cart</span>
        </div>

        <h1 className="text-4xl font-serif font-bold text-foreground mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              {/* Cart Header */}
              <div className="p-6 border-b border-border bg-muted flex justify-between items-center">
                <span className="font-semibold text-foreground">
                  {items.length} {items.length === 1 ? 'item' : 'items'} in cart
                </span>
                <button
                  onClick={clearCart}
                  className="text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  Clear Cart
                </button>
              </div>

              {/* Cart Items */}
              <div className="divide-y divide-border">
                {items.map((item) => (
                  <div key={item.id} className="p-6 flex gap-6">
                    <div className="w-24 h-24 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                      {item.image ? (
                        (item.image.match(/\.(png|jpe?g|webp|svg)$/i) ? (
                          <img
                            src={`/assets/${item.image}`}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <span className="text-3xl">{item.image}</span>
                        ))
                      ) : (
                        <span className="text-3xl">🌾</span>
                      )}
                    </div>

                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-1">{item.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{item.size}</p>
                      <p className="text-lg font-bold text-accent">₹{item.price}</p>
                    </div>

                    <div className="flex flex-col items-end gap-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 border border-border rounded-lg p-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-muted transition-colors"
                        >
                          <Minus size={16} className="text-foreground" />
                        </button>
                        <span className="w-6 text-center font-medium text-foreground">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-muted transition-colors"
                        >
                          <Plus size={16} className="text-foreground" />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} className="text-destructive" />
                      </button>

                      {/* Item Total */}
                      <div className="font-semibold text-foreground">
                        ₹{item.price * item.quantity}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Continue Shopping */}
            <div className="mt-6">
              <Link href="/products">
                <Button variant="outline" className="w-full">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-xl border border-border p-6 sticky top-24">
              <h2 className="text-xl font-semibold text-foreground mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6 pb-6 border-b border-border">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-accent' : ''}>
                    {shipping === 0 ? 'Free' : `₹${shipping}`}
                  </span>
                </div>
                {shipping === 0 && (
                  <p className="text-xs text-accent">Free delivery for orders above ₹500</p>
                )}
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax (5%)</span>
                  <span>₹{tax}</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="font-semibold text-lg text-foreground">Total</span>
                <span className="text-2xl font-bold text-accent">₹{finalTotal}</span>
              </div>

              <Link href="/checkout">
                <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground">
                  Proceed to Checkout
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>

              {/* Trust Badges */}
              <div className="mt-8 space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span className="text-muted-foreground">100% Secure Checkout</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span className="text-muted-foreground">Money-back Guarantee</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span className="text-muted-foreground">Fast Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
