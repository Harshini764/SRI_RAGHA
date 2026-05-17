'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { AlertCircle } from 'lucide-react'

export default function UnauthorizedPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-card rounded-xl border border-border p-8 text-center">
          <div className="mb-4 flex justify-center">
            <div className="bg-destructive/20 p-4 rounded-full">
              <AlertCircle size={32} className="text-destructive" />
            </div>
          </div>

          <h1 className="text-3xl font-serif font-bold text-foreground mb-2">Access Denied</h1>
          <p className="text-muted-foreground mb-6">
            You don't have permission to access the admin dashboard. Only authorized administrators can access this area.
          </p>

          <div className="space-y-3">
            <Link href="/">
              <Button className="w-full bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground">
                Return to Home
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" className="w-full text-foreground border-border hover:bg-muted">
                Sign In with Different Account
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
