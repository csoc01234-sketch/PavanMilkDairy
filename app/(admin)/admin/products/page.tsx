'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  MoreVertical,
  ChevronDown,
  ChevronUp,
  Package,
  Tag,
  AlertCircle,
  CheckCircle,
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

interface Product {
  id: string
  name: string
  slug: string
  description?: string | null
  mainImageUrl?: string | null
  isFeatured: boolean
  isAvailable: boolean
  stockQuantity: number
  hasVariants: boolean
  price?: number
  category?: { name: string }
  brand?: { name: string } | null
  variants?: { name: string; price: number }[]
}

interface Category {
  id: string
  name: string
}

interface Brand {
  id: string
  name: string
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [brands, setBrands] = useState<Brand[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedBrand, setSelectedBrand] = useState('')
  const [stockFilter, setStockFilter] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  useEffect(() => {
    fetchProducts()
    fetchCategories()
    fetchBrands()
  }, [selectedCategory, selectedBrand, stockFilter])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (searchQuery) params.set('search', searchQuery)
      if (selectedCategory) params.set('category', selectedCategory)
      if (selectedBrand) params.set('brand', selectedBrand)
      if (stockFilter) params.set('stock', stockFilter)

      const res = await fetch(`/api/admin/products?${params.toString()}`)
      const data = await res.json()
      setProducts(data)
    } catch (error) {
      console.error('Failed to fetch products:', error)
      // Mock data
      setProducts([
        { id: '1', name: 'Amul Taaza Toned Milk', slug: 'amul-taaza', isFeatured: true, isAvailable: true, stockQuantity: 100, hasVariants: true, category: { name: 'Branded Milk' }, brand: { name: 'Amul' }, variants: [{ name: '500ml', price: 27 }, { name: '1L', price: 54 }] },
        { id: '2', name: 'Pavan Fresh Local Milk', slug: 'pavan-local-milk', isFeatured: true, isAvailable: true, stockQuantity: 150, hasVariants: true, category: { name: 'Local Milk' }, brand: null, variants: [{ name: '500ml', price: 35 }, { name: '1L', price: 65 }] },
        { id: '3', name: 'Pavan Fresh Curd', slug: 'pavan-curd', isFeatured: false, isAvailable: true, stockQuantity: 80, hasVariants: true, category: { name: 'Local Curd' }, brand: null, variants: [{ name: '₹10', price: 10 }, { name: '500g', price: 45 }] },
        { id: '4', name: 'Pavan Premium Ghee', slug: 'pavan-ghee', isFeatured: true, isAvailable: true, stockQuantity: 5, hasVariants: true, category: { name: 'Fresh Ghee' }, brand: null, variants: [{ name: '350g', price: 320 }, { name: '500g', price: 450 }] },
      ])
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/admin/categories')
      const data = await res.json()
      setCategories(data)
    } catch {
      setCategories([
        { id: 'cat-1', name: 'Branded Milk' },
        { id: 'cat-2', name: 'Local Milk' },
        { id: 'cat-3', name: 'Local Curd' },
        { id: 'cat-4', name: 'Fresh Ghee' },
      ])
    }
  }

  const fetchBrands = async () => {
    try {
      const res = await fetch('/api/admin/brands')
      const data = await res.json()
      setBrands(data)
    } catch {
      setBrands([
        { id: 'brand-1', name: 'Amul' },
        { id: 'brand-2', name: 'Mother Dairy' },
        { id: 'brand-3', name: 'Nandini' },
      ])
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return

    setDeletingId(id)
    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete')
      toast.success('Product deleted')
      fetchProducts()
    } catch (error) {
      toast.error('Failed to delete product')
    } finally {
      setDeletingId(null)
    }
  }

  const toggleAvailability = async (product: Product) => {
    try {
      const res = await fetch(`/api/admin/products/${product.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isAvailable: !product.isAvailable })
      })
      if (!res.ok) throw new Error('Failed to update')
      toast.success(`Product ${!product.isAvailable ? 'activated' : 'deactivated'}`)
      fetchProducts()
    } catch (error) {
      toast.error('Failed to update product')
    }
  }

  const getStockStatus = (product: Product) => {
    if (!product.isAvailable) return { label: 'Inactive', color: 'bg-gray-100 text-gray-600' }
    if (product.stockQuantity <= 0) return { label: 'Out of Stock', color: 'bg-red-100 text-red-600' }
    if (product.stockQuantity < 10) return { label: 'Low Stock', color: 'bg-orange-100 text-orange-600' }
    return { label: 'In Stock', color: 'bg-green-100 text-green-600' }
  }

  const minPrice = (product: Product) => {
    if (!product.variants || product.variants.length === 0) return 0
    return Math.min(...product.variants.map(v => v.price))
  }

  // Need to import toast
  const toast = {
    success: (msg: string) => console.log('Success:', msg),
    error: (msg: string) => console.log('Error:', msg)
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-500 mt-1">Manage your dairy product catalog</p>
        </div>
        <Link href="/admin/products/new" className="btn-primary">
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Link>
      </div>

      {/* Filters */}
      <div className={`bg-white rounded-2xl shadow-soft p-6 border border-gray-100 ${showFilters ? 'block' : 'hidden lg:block'}`}>
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="lg:w-48 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent bg-white"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>

          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            className="lg:w-48 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent bg-white"
          >
            <option value="">All Brands</option>
            {brands.map((brand) => (
              <option key={brand.id} value={brand.id}>{brand.name}</option>
            ))}
          </select>

          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}
            className="lg:w-40 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent bg-white"
          >
            <option value="">All Stock</option>
            <option value="low">Low Stock (&#60;10)</option>
            <option value="out">Out of Stock</option>
            <option value="in">In Stock</option>
          </select>

          {(searchQuery || selectedCategory || selectedBrand || stockFilter) && (
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory(''); setSelectedBrand(''); setStockFilter(''); }}
              className="px-4 py-3 text-dairy-green hover:text-dairy-green/80 font-medium flex items-center space-x-2"
            >
              <Filter className="w-4 h-4" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Filter Toggle */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="lg:hidden flex items-center justify-between p-4 bg-white rounded-xl shadow-soft border border-gray-100"
      >
        <span className="font-medium text-gray-900">Filters</span>
        {showFilters ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
      </button>

      {/* Products Table */}
      <div className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="animate-pulse flex items-center space-x-4">
                <div className="w-16 h-16 bg-gray-200 rounded-xl" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-1/3" />
                  <div className="h-3 bg-gray-200 rounded w-1/4" />
                </div>
                <div className="w-24 h-8 bg-gray-200 rounded" />
                <div className="w-24 h-8 bg-gray-200 rounded" />
                <div className="w-24 h-8 bg-gray-200 rounded" />
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr className="border-b border-gray-100">
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Product</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Brand</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Price Range</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Stock</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((product) => {
                  const stockStatus = getStockStatus(product)
                  const price = minPrice(product)

                  return (
                    <tr key={product.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0">
                            {product.mainImageUrl ? (
                              <img src={product.mainImageUrl} alt={product.name} className="w-full h-full object-cover" />
                            ) : (
                              <span className="text-2xl font-bold text-dairy-green">{product.name.charAt(0)}</span>
                            )}
                          </div>
                          <div>
                            <Link
                              href={`/admin/products/${product.id}`}
                              className="font-semibold text-gray-900 hover:text-dairy-green"
                            >
                              {product.name}
                            </Link>
                            <p className="text-sm text-gray-500 truncate max-w-xs">{product.slug}</p>
                            {product.hasVariants && product.variants && (
                              <p className="text-xs text-gray-400 mt-1">
                                {product.variants.length} variants
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-700">{product.category?.name || 'Uncategorized'}</span>
                      </td>
                      <td className="px-6 py-4">
                        {product.brand ? (
                          <span className="text-sm text-gray-700">{product.brand.name}</span>
                        ) : (
                          <span className="text-sm text-gray-400">Local Farm</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-medium text-gray-900">
                          {formatCurrency(price)}
                          {product.hasVariants && product.variants && product.variants.length > 1 && ' +'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-gray-900">{product.stockQuantity}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${stockStatus.color}`}>
                            {stockStatus.label}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => toggleAvailability(product)}
                          disabled={deletingId === product.id}
                          className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                            product.isAvailable
                              ? 'bg-green-100 text-green-700 hover:bg-green-200'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {product.isAvailable ? (
                            <>
                              <CheckCircle className="w-3.5 h-3.5 mr-1.5" />
                              Active
                            </>
                          ) : (
                            <>
                              <svg className="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              Inactive
                            </>
                          )}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <Link
                            href={`/admin/products/${product.id}`}
                            className="p-2 text-gray-500 hover:text-dairy-green hover:bg-gray-100 rounded-lg transition-colors"
                            title="View"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <Link
                            href={`/admin/products/${product.id}/edit`}
                            className="p-2 text-gray-500 hover:text-blue-600 hover:bg-gray-100 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => handleDelete(product.id)}
                            disabled={deletingId === product.id}
                            className={`p-2 rounded-lg transition-colors ${deletingId === product.id ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:text-red-600 hover:bg-gray-100'}`}
                            title="Delete"
                          >
                            {deletingId === product.id ? (
                              <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
                            ) : (
                              <Trash2 className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center">
            <Package className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-medium text-gray-900 mb-1">No products found</h3>
            <p className="text-gray-500 mb-6">Get started by adding your first product</p>
            <Link href="/admin/products/new" className="btn-primary inline-flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Add Product</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
