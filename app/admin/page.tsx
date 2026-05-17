'use client'

import { useMemo, useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/footer'
import { BarChart, Users, ShoppingCart, FileText, Plus, Edit, Trash2, Eye } from 'lucide-react'
import { PRODUCT_CATEGORIES, type Product } from '@/lib/product-data'
import { signOut, checkAdminAccess } from '@/lib/auth-utils'
import { useRouter } from 'next/navigation'
import type { User } from '@supabase/supabase-js'

type ManagedProduct = Product & {
  categoryId: string
  categoryName: string
  stock: number
  orders: number
  description: string
}

type ProductFormState = {
  id: number
  name: string
  price: number
  quantity: string
  image: string
  categoryId: string
  description: string
  benefits: string
  dietary: string
  bestseller: boolean
}

const ORDERS = [
  { id: '#ORD-001', customer: 'Priya M.', total: 2599, status: 'Delivered', date: '2024-05-08' },
  { id: '#ORD-002', customer: 'Rajesh K.', total: 1899, status: 'Processing', date: '2024-05-07' },
  { id: '#ORD-003', customer: 'Anjali S.', total: 3499, status: 'Shipped', date: '2024-05-06' },
  { id: '#ORD-004', customer: 'Amit P.', total: 1299, status: 'Pending', date: '2024-05-05' },
  { id: '#ORD-005', customer: 'Deepa V.', total: 2899, status: 'Delivered', date: '2024-05-04' },
]

const TABS = ['Dashboard', 'Products', 'Orders', 'Blog', 'Users']

const buildInitialProducts = (): ManagedProduct[] =>
  PRODUCT_CATEGORIES.flatMap((category, categoryIndex) =>
    category.products.map((product, index) => ({
      ...product,
      categoryId: category.id,
      categoryName: category.name,
      stock: 320 + categoryIndex * 40 + index * 12,
      orders: 45 + categoryIndex * 10 + index * 6,
      description: `${product.name} is one of our premium ${category.name.toLowerCase()} items with authentic flavor and texture.`,
    }))
  )

const initialFormState: ProductFormState = {
  id: 0,
  name: '',
  price: 0,
  quantity: '250 gms',
  image: '',
  categoryId: PRODUCT_CATEGORIES[0]?.id ?? 'laddus',
  description: '',
  benefits: '',
  dietary: '',
  bestseller: false,
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('Dashboard')
  const [showProductForm, setShowProductForm] = useState(false)
  const [products, setProducts] = useState<ManagedProduct[]>(buildInitialProducts())
  const [editingProductId, setEditingProductId] = useState<number | null>(null)
  const [formState, setFormState] = useState<ProductFormState>(initialFormState)
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [isAuthorized, setIsAuthorized] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { isAdmin, user: currentUser } = await checkAdminAccess()

        if (!currentUser) {
          router.push('/login')
          return
        }

        if (!isAdmin) {
          router.push('/unauthorized')
          return
        }

        setUser(currentUser)
        setIsAuthorized(true)
      } catch (error) {
        router.push('/login')
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [router])

  const handleSignOut = async () => {
    try {
      await signOut()
      router.push('/login')
    } catch (error) {
      console.error('Sign out error:', error)
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </main>
    )
  }

  if (!isAuthorized) {
    return null
  }

  const dashboardStats = useMemo(
    () => [
      { label: 'Total Products', value: products.length, icon: ShoppingCart, color: 'bg-accent' },
      { label: 'Categories', value: PRODUCT_CATEGORIES.length, icon: Users, color: 'bg-secondary' },
      { label: 'Bestsellers', value: products.filter((product) => product.bestseller).length, icon: BarChart, color: 'bg-accent' },
      { label: 'Active Orders', value: ORDERS.length, icon: FileText, color: 'bg-secondary' },
    ],
    [products]
  )

  const resetForm = () => {
    setEditingProductId(null)
    setFormState(initialFormState)
  }

  const openNewProductForm = () => {
    resetForm()
    setShowProductForm(true)
  }

  const onFormChange = (field: keyof ProductFormState, value: string | number | boolean) => {
    setFormState((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const saveProduct = () => {
    const nextId = Math.max(...products.map((product) => product.id), 0) + 1
    const benefits = formState.benefits
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
    const dietary = formState.dietary
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
    const category = PRODUCT_CATEGORIES.find((cat) => cat.id === formState.categoryId)
    const categoryName = category?.name ?? PRODUCT_CATEGORIES[0]?.name ?? 'General'

    const newProduct: ManagedProduct = {
      id: editingProductId ?? nextId,
      name: formState.name || 'New Product',
      price: formState.price,
      quantity: formState.quantity || '250 gms',
      image: formState.image || 'default.png',
      benefits,
      color: 'from-slate-200 to-slate-300',
      dietary,
      bestseller: formState.bestseller,
      categoryId: formState.categoryId,
      categoryName,
      stock: 120,
      orders: 30,
      description: formState.description || `Fresh ${formState.name || 'product'} from our shop.`,
    }

    if (editingProductId) {
      setProducts((current) => current.map((product) => (product.id === editingProductId ? newProduct : product)))
    } else {
      setProducts((current) => [newProduct, ...current])
    }

    setShowProductForm(false)
    resetForm()
  }

  const editProduct = (product: ManagedProduct) => {
    setEditingProductId(product.id)
    setFormState({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: product.quantity,
      image: product.image,
      categoryId: product.categoryId,
      description: product.description,
      benefits: product.benefits.join(', '),
      dietary: product.dietary.join(', '),
      bestseller: product.bestseller,
    })
    setShowProductForm(true)
  }

  const deleteProduct = (productId: number) => {
    setProducts((current) => current.filter((product) => product.id !== productId))
  }

  return (
    <main className="min-h-screen bg-background">
      <header className="bg-primary text-primary-foreground border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-serif font-bold">Admin Dashboard</h1>
            <p className="text-sm opacity-80">Sri Ragha Millet Hub product manager</p>
            {user && <p className="text-xs opacity-70">Logged in as: {user.email}</p>}
          </div>
          <Button
            onClick={handleSignOut}
            variant="outline"
            className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary"
          >
            Sign Out
          </Button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-4 mb-8 border-b border-border overflow-x-auto pb-4">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 font-medium whitespace-nowrap transition-colors border-b-2 ${
                activeTab === tab
                  ? 'border-accent text-accent'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Dashboard' && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              {dashboardStats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div key={index} className="bg-card rounded-3xl border border-border p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-medium text-muted-foreground">{stat.label}</h3>
                      <div className={`${stat.color} p-3 rounded-2xl`}>
                        <Icon size={20} className="text-white" />
                      </div>
                    </div>
                    <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  </div>
                )
              })}
            </div>

            <div className="bg-card rounded-3xl border border-border p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">Recent Orders</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-muted-foreground">
                      <th className="py-3 px-4">Order ID</th>
                      <th className="py-3 px-4">Customer</th>
                      <th className="py-3 px-4">Total</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ORDERS.map((order) => (
                      <tr key={order.id} className="border-b border-border hover:bg-muted transition-colors">
                        <td className="py-3 px-4 font-mono text-foreground">{order.id}</td>
                        <td className="py-3 px-4 text-foreground">{order.customer}</td>
                        <td className="py-3 px-4 text-accent font-semibold">₹{order.total}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            order.status === 'Delivered' ? 'bg-accent/20 text-accent' :
                            order.status === 'Shipped' ? 'bg-secondary/20 text-secondary' :
                            order.status === 'Processing' ? 'bg-accent/10 text-accent' :
                            'bg-muted text-muted-foreground'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-muted-foreground">{order.date}</td>
                        <td className="py-3 px-4 text-foreground">
                          <button className="inline-flex items-center gap-2 text-accent hover:text-secondary transition-colors">
                            <Eye size={16} /> View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Products' && (
          <div>
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-3xl font-serif font-bold text-foreground mb-2">Product Management</h2>
                <p className="text-sm text-muted-foreground max-w-2xl">
                  Add, edit, and remove products that appear in the shop. This section manages the current product catalog.
                </p>
              </div>
              <Button
                type="button"
                onClick={openNewProductForm}
                className="inline-flex items-center bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <Plus size={18} className="mr-2" />
                {showProductForm ? 'Close Form' : 'Add Product'}
              </Button>
            </div>

            {showProductForm && (
              <div className="bg-card rounded-3xl border border-border p-6 mb-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {editingProductId ? 'Edit Product' : 'Add New Product'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Update the product details and save to refresh the catalog.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(event) => onFormChange('name', event.target.value)}
                    placeholder="Product Name"
                    className="px-4 py-3 border border-border rounded-2xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent/40"
                  />
                  <input
                    type="number"
                    value={formState.price}
                    onChange={(event) => onFormChange('price', Number(event.target.value))}
                    placeholder="Price"
                    className="px-4 py-3 border border-border rounded-2xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent/40"
                  />
                  <input
                    type="text"
                    value={formState.quantity}
                    onChange={(event) => onFormChange('quantity', event.target.value)}
                    placeholder="Quantity (e.g. 250 gms)"
                    className="px-4 py-3 border border-border rounded-2xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent/40"
                  />
                  <select
                    value={formState.categoryId}
                    onChange={(event) => onFormChange('categoryId', event.target.value)}
                    className="px-4 py-3 border border-border rounded-2xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent/40"
                  >
                    {PRODUCT_CATEGORIES.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={formState.image}
                    onChange={(event) => onFormChange('image', event.target.value)}
                    placeholder="Image filename (e.g. Ragi.png)"
                    className="px-4 py-3 border border-border rounded-2xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent/40"
                  />
                  <input
                    type="text"
                    value={formState.dietary}
                    onChange={(event) => onFormChange('dietary', event.target.value)}
                    placeholder="Dietary tags (comma separated)"
                    className="px-4 py-3 border border-border rounded-2xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent/40"
                  />
                  <textarea
                    value={formState.benefits}
                    onChange={(event) => onFormChange('benefits', event.target.value)}
                    placeholder="Benefits (comma separated)"
                    rows={3}
                    className="col-span-1 lg:col-span-2 px-4 py-3 border border-border rounded-2xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 resize-none"
                  />
                  <textarea
                    value={formState.description}
                    onChange={(event) => onFormChange('description', event.target.value)}
                    placeholder="Description"
                    rows={3}
                    className="col-span-1 lg:col-span-2 px-4 py-3 border border-border rounded-2xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 resize-none"
                  />
                  <label className="flex items-center gap-3 col-span-1 lg:col-span-2 text-sm text-foreground">
                    <input
                      type="checkbox"
                      checked={formState.bestseller}
                      onChange={(event) => onFormChange('bestseller', event.target.checked)}
                      className="w-4 h-4 rounded border-border text-accent focus:ring-accent"
                    />
                    Mark as bestseller
                  </label>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
                  <Button type="button" onClick={saveProduct} className="bg-accent text-accent-foreground hover:bg-accent/90">
                    {editingProductId ? 'Save Changes' : 'Create Product'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowProductForm(false)
                      resetForm()
                    }}
                    className="text-foreground border-border hover:bg-muted"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            <div className="bg-card rounded-3xl border border-border overflow-hidden">
              <div className="px-6 py-5 border-b border-border flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Current Catalog</h3>
                  <p className="text-sm text-muted-foreground">{products.length} products across {PRODUCT_CATEGORIES.length} categories.</p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted text-left text-muted-foreground">
                    <tr>
                      <th className="py-3 px-4 font-medium">Product</th>
                      <th className="py-3 px-4 font-medium">Category</th>
                      <th className="py-3 px-4 font-medium">Price</th>
                      <th className="py-3 px-4 font-medium">Quantity</th>
                      <th className="py-3 px-4 font-medium">Bestseller</th>
                      <th className="py-3 px-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} className="border-b border-border hover:bg-muted transition-colors">
                        <td className="py-3 px-4 text-foreground">{product.name}</td>
                        <td className="py-3 px-4 text-muted-foreground">{product.categoryName}</td>
                        <td className="py-3 px-4 text-accent font-semibold">₹{product.price}</td>
                        <td className="py-3 px-4 text-foreground">{product.quantity}</td>
                        <td className="py-3 px-4 text-foreground">{product.bestseller ? 'Yes' : 'No'}</td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => editProduct(product)}
                              className="p-2 rounded-2xl border border-border hover:bg-accent/10 transition-colors"
                            >
                              <Edit size={16} className="text-accent" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteProduct(product.id)}
                              className="p-2 rounded-2xl border border-border hover:bg-destructive/10 transition-colors"
                            >
                              <Trash2 size={16} className="text-destructive" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Orders' && (
          <div className="bg-card rounded-3xl border border-border p-6">
            <h2 className="text-xl font-semibold text-foreground mb-4">All Orders</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-muted-foreground">
                    <th className="py-3 px-4">Order ID</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Total</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {ORDERS.map((order) => (
                    <tr key={order.id} className="border-b border-border hover:bg-muted transition-colors">
                      <td className="py-3 px-4 font-mono text-foreground">{order.id}</td>
                      <td className="py-3 px-4 text-foreground">{order.customer}</td>
                      <td className="py-3 px-4 text-accent font-semibold">₹{order.total}</td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          order.status === 'Delivered' ? 'bg-accent/20 text-accent' :
                          order.status === 'Shipped' ? 'bg-secondary/20 text-secondary' :
                          order.status === 'Processing' ? 'bg-accent/10 text-accent' :
                          'bg-muted text-muted-foreground'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">{order.date}</td>
                      <td className="py-3 px-4">
                        <button className="text-accent hover:text-secondary transition-colors inline-flex items-center gap-2">
                          <Edit size={18} /> Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'Blog' && (
          <div>
            <div className="mb-6 flex justify-end">
              <Button className="bg-primary text-primary-foreground hover:bg-accent">
                <Plus size={20} className="mr-2" />
                New Post
              </Button>
            </div>
            <div className="bg-card rounded-3xl border border-border p-6 text-center">
              <p className="text-muted-foreground">Blog management interface - Manage blog posts, categories, and comments here.</p>
            </div>
          </div>
        )}

        {activeTab === 'Users' && (
          <div className="bg-card rounded-3xl border border-border p-6 text-center">
            <p className="text-muted-foreground">User management interface - View and manage customer accounts and permissions here.</p>
          </div>
        )}
      </div>

      <Footer />
    </main>
  )
}
