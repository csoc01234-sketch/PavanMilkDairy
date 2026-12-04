'use client'

import React, { useState, useEffect } from 'react'
import ProductCard from '@/components/ProductCard'
import { Search, Filter, X, ChevronDown, ChevronUp } from 'lucide-react'

interface Product {
  id: string
  name: string
  slug: string
  description?: string | null
  mainImageUrl?: string | null
  categoryId: string
  isFeatured: boolean
  isAvailable: boolean
  stockQuantity: number
  hasVariants: boolean
  variants?: {
    id: string
    name: string
    quantity: string
    price: number
  }[]
  category?: { name: string; slug: string }
  brand?: { name: string } | null
}

interface Category {
  id: string
  name: string
  slug: string
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState('featured')

  useEffect(() => {
    // Fetch categories
    fetch('/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(() => {
        // Fallback categories
        setCategories([
          { id: 'cat-1', name: 'Branded Milk', slug: 'branded-milk' },
          { id: 'cat-2', name: 'Local Milk', slug: 'local-milk' },
          { id: 'cat-3', name: 'Local Curd', slug: 'local-curd' },
          { id: 'cat-4', name: 'Fresh Ghee', slug: 'fresh-ghee' },
        ])
      })

    fetchProducts()
  }, [selectedCategory, sortBy])

  const fetchProducts = () => {
    setLoading(true)
    const params = new URLSearchParams()
    if (selectedCategory) params.set('category', selectedCategory)
    if (sortBy === 'price-low') params.set('sort', 'price-asc')
    if (sortBy === 'price-high') params.set('sort', 'price-desc')
    if (sortBy === 'newest') params.set('sort', 'newest')

    fetch(`/api/products?${params.toString()}`)
      .then(res => res.json())
      .then(data => {
        let filtered = data
        if (searchQuery) {
          filtered = data.filter((p: Product) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.brand?.name.toLowerCase().includes(searchQuery.toLowerCase())
          )
        }
        setProducts(filtered)
        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
      })
  }

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+918522802935'
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`

  return (
    <div className="min-h-screen bg-milk-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">All Products</h1>
          <p className="text-gray-600 mt-2">
            Browse our complete range of fresh dairy products
          </p>
        </div>

        {/* Filters & Search */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent text-gray-900 placeholder-gray-400"
              />
            </div>

            {/* Category Filter */}
            <div className="relative flex-1 sm:w-64">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full pl-12 pr-10 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent text-gray-900 bg-white appearance-none cursor-pointer"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.slug}>{cat.name}</option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="relative flex-1 sm:w-48">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full pr-10 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent text-gray-900 bg-white appearance-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest First</option>
              </select>
            </div>

            {/* Clear Filters */}
            {(selectedCategory || searchQuery) && (
              <button
                onClick={() => { setSelectedCategory(''); setSearchQuery(''); }}
                className="flex items-center space-x-2 text-dairy-green hover:text-dairy-green/80 font-medium px-4 py-3"
              >
                <X className="w-4 h-4" />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden flex items-center justify-between p-4 bg-white rounded-xl shadow-soft border border-gray-100"
          >
            <span className="font-medium text-gray-900">Filters</span>
            {showFilters ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>

          {/* Sidebar Filters (Desktop) */}
          <aside className={`lg:w-64 ${showFilters ? 'block' : 'lg:block hidden'}`}>
            <div className="bg-white rounded-2xl shadow-soft p-6 sticky top-28">
              <h3 className="font-bold text-gray-900 mb-4">Categories</h3>
              <ul className="space-y-2">
                <li>
                  <label className={`flex items-center space-x-3 cursor-pointer px-3 py-2 rounded-lg transition-colors ${
                    !selectedCategory ? 'bg-dairy-green/10 text-dairy-green' : 'text-gray-600 hover:bg-gray-50'
                  }`}>
                    <input
                      type="radio"
                      name="category"
                      value=""
                      checked={!selectedCategory}
                      onChange={() => setSelectedCategory('')}
                      className="text-dairy-green focus:ring-dairy-green"
                    />
                    <span>All Categories</span>
                  </label>
                </li>
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <label className={`flex items-center space-x-3 cursor-pointer px-3 py-2 rounded-lg transition-colors ${
                      selectedCategory === cat.slug ? 'bg-dairy-green/10 text-dairy-green' : 'text-gray-600 hover:bg-gray-50'
                    }`}>
                      <input
                        type="radio"
                        name="category"
                        value={cat.slug}
                        checked={selectedCategory === cat.slug}
                        onChange={() => setSelectedCategory(cat.slug)}
                        className="text-dairy-green focus:ring-dairy-green"
                      />
                      <span>{cat.name}</span>
                    </label>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">Brands</h3>
                <ul className="space-y-2">
                  {['Amul', 'Mother Dairy', 'Nandini', 'Local Farm'].map((brand) => (
                    <li key={brand}>
                      <label className="flex items-center space-x-3 cursor-pointer px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors text-gray-600">
                        <input type="checkbox" className="text-dairy-green focus:ring-dairy-green" />
                        <span>{brand}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          {/* Products */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                {loading ? 'Loading...' : products.length === 0 ? 'No products found' : `${products.length} products found`}
              </p>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="animate-pulse bg-white rounded-2xl h-80" />
                ))}
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500 mb-6">Try adjusting your search or filter criteria</p>
                <button
                  onClick={() => { setSelectedCategory(''); setSearchQuery(''); }}
                  className="btn-secondary"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>

        {/* WhatsApp CTA at bottom */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">Can't find what you're looking for?</p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <span>Contact us on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  )
}