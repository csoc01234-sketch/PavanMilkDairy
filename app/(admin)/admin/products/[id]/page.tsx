'use client'

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  Edit,
  Trash2,
  Tag,
  Package,
  CheckCircle,
  XCircle,
  DollarSign,
  Image as ImageIcon,
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { toast } from 'react-hot-toast'

interface Variant {
  id: string
  name: string
  quantity: string
  price: number
  sku?: string | null
  isAvailable: boolean
}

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
  category?: { name: string }
  brand?: { name: string } | null
  variants: Variant[]
}

export default function AdminProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const productId = params.id as string

  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    fetchProduct()
  }, [productId])

  const fetchProduct = async () => {
    try {
      const res = await fetch(`/api/admin/products/${productId}`)
      if (!res.ok) throw new Error('Product not found')
      const data = await res.json()
      setProduct(data)
    } catch (error) {
      toast.error('Failed to load product')
      router.push('/admin/products')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this product? This action cannot be undone.')) return

    setDeleting(true)
    try {
      const res = await fetch(`/api/admin/products/${productId}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete')
      toast.success('Product deleted')
      router.push('/admin/products')
    } catch (error) {
      toast.error('Failed to delete product')
    } finally {
      setDeleting(false)
    }
  }

  const getStockStatus = (product: Product) => {
    if (!product.isAvailable) return { label: 'Inactive', color: 'bg-gray-100 text-gray-600' }
    if (product.stockQuantity <= 0) return { label: 'Out of Stock', color: 'bg-red-100 text-red-600' }
    if (product.stockQuantity < 10) return { label: 'Low Stock', color: 'bg-orange-100 text-orange-600' }
    return { label: 'In Stock', color: 'bg-green-100 text-green-600' }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse flex items-center justify-between">
          <div className="h-8 bg-gray-200 rounded w-1/4" />
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 h-96 bg-gray-100 rounded-2xl" />
          <div className="h-96 bg-gray-100 rounded-2xl" />
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900 mb-1">Product not found</h3>
        <Link href="/admin/products" className="text-dairy-green hover:underline">Back to Products</Link>
      </div>
    )
  }

  const stockStatus = getStockStatus(product)

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-4">
          <Link href="/admin/products" className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
            <p className="text-gray-500">ID: {product.id.slice(0, 8)}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Link href={`/admin/products/${productId}/edit`} className="btn-secondary">
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Link>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="btn-secondary text-red-600 border-red-200 hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Product Image */}
          <div className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden">
            <div className="aspect-square bg-gray-50 flex items-center justify-center">
              {product.mainImageUrl ? (
                <img src={product.mainImageUrl} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                <div className="text-center">
                  <ImageIcon className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p className="text-gray-500">No image uploaded</p>
                </div>
              )}
            </div>
            <div className="p-4 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {product.isFeatured && (
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">
                    Featured
                  </span>
                )}
                {product.brand && (
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                    {product.brand.name}
                  </span>
                )}
              </div>
              <span className="text-sm text-gray-500">Category: {product.category?.name || 'Uncategorized'}</span>
            </div>
          </div>

          {/* Description */}
          {product.description && (
            <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Description</h2>
              <p className="text-gray-700 whitespace-pre-wrap">{product.description}</p>
            </div>
          )}

          {/* Variants */}
          {product.hasVariants && product.variants.length > 0 && (
            <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Variants ({product.variants.length})</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Quantity</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">SKU</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {product.variants.map((variant) => (
                      <tr key={variant.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium text-gray-900">{variant.name}</td>
                        <td className="px-4 py-3 text-gray-700">{variant.quantity}</td>
                        <td className="px-4 py-3 font-semibold text-gray-900">{formatCurrency(variant.price)}</td>
                        <td className="px-4 py-3 text-gray-500 font-mono text-sm">{variant.sku || '-'}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${variant.isAvailable ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                            {variant.isAvailable ? 'Available' : 'Hidden'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status Card */}
          <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-6 sticky top-28">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Product Status</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Availability</p>
                <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium ${stockStatus.color}`}>
                  {stockStatus.label}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Stock Quantity</p>
                <p className="font-bold text-2xl text-gray-900">{product.stockQuantity}</p>
              </div>
              <div className="pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-500 mb-1">Featured</p>
                <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium ${product.isFeatured ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'}`}>
                  {product.isFeatured ? 'Yes' : 'No'}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Has Variants</p>
                <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium ${product.hasVariants ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>
                  {product.hasVariants ? 'Yes' : 'No'}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Info */}
          <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Info</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Slug</span>
                <span className="font-medium text-gray-900 font-mono text-sm">{product.slug}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Category</span>
                <span className="font-medium text-gray-900">{product.category?.name || 'Uncategorized'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Brand</span>
                <span className="font-medium text-gray-900">{product.brand?.name || 'Local Farm'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Min Price</span>
                <span className="font-bold text-dairy-green">
                  {product.variants && product.variants.length > 0
                    ? formatCurrency(Math.min(...product.variants.map(v => v.price)))
                    : 'N/A'
                  }
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Max Price</span>
                <span className="font-bold text-dairy-green">
                  {product.variants && product.variants.length > 0
                    ? formatCurrency(Math.max(...product.variants.map(v => v.price)))
                    : 'N/A'
                  }
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Actions</h2>
            <div className="space-y-3">
              <Link href={`/admin/products/${productId}/edit`} className="w-full btn-primary text-center">
                <Edit className="w-4 h-4 mr-2" />
                Edit Product
              </Link>
              <Link href={`/product/${product.slug}`} target="_blank" rel="noopener noreferrer" className="w-full btn-secondary text-center">
                <ImageIcon className="w-4 h-4 mr-2" />
                View on Website
              </Link>
              <button onClick={handleDelete} disabled={deleting} className="w-full btn-secondary text-center text-red-600 border-red-200 hover:bg-red-50">
                <Trash2 className="w-4 h-4 mr-2" />
                {deleting ? 'Deleting...' : 'Delete Product'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}