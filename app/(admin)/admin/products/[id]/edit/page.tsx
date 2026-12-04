'use client'

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  Image,
  X,
  Eye,
} from 'lucide-react'
import { toast } from 'react-hot-toast'

interface Category {
  id: string
  name: string
}

interface Brand {
  id: string
  name: string
}

interface Variant {
  id: string
  name: string
  quantity: string
  price: number
  sku?: string
  isAvailable: boolean
}

interface Product {
  id: string
  name: string
  slug: string
  description?: string | null
  categoryId: string
  brandId?: string | null
  mainImageUrl?: string | null
  isFeatured: boolean
  isAvailable: boolean
  stockQuantity: number
  hasVariants: boolean
  variants: Variant[]
}

export default function AdminProductEditPage() {
  const params = useParams()
  const router = useRouter()
  const productId = params.id as string

  const [categories, setCategories] = useState<Category[]>([])
  const [brands, setBrands] = useState<Brand[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [product, setProduct] = useState<Product | null>(null)

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    categoryId: '',
    brandId: '',
    mainImageUrl: '',
    isFeatured: false,
    isAvailable: true,
    stockQuantity: 0,
    hasVariants: false,
  })

  const [variants, setVariants] = useState<Variant[]>([])
  const [showVariantModal, setShowVariantModal] = useState(false)
  const [editingVariant, setEditingVariant] = useState<Variant | null>(null)

  const [variantForm, setVariantForm] = useState({
    name: '',
    quantity: '',
    price: 0,
    sku: '',
    isAvailable: true,
  })

  useEffect(() => {
    fetchData()
  }, [productId])

  const fetchData = async () => {
    try {
      const [productRes, categoriesRes, brandsRes] = await Promise.all([
        fetch(`/api/admin/products/${productId}`),
        fetch('/api/admin/categories'),
        fetch('/api/admin/brands'),
      ])

      const [productData, categoriesData, brandsData] = await Promise.all([
        productRes.json(),
        categoriesRes.json(),
        brandsRes.json(),
      ])

      if (productData) {
        setProduct(productData)
        setFormData({
          name: productData.name,
          slug: productData.slug,
          description: productData.description || '',
          categoryId: productData.categoryId,
          brandId: productData.brandId || '',
          mainImageUrl: productData.mainImageUrl || '',
          isFeatured: productData.isFeatured,
          isAvailable: productData.isAvailable,
          stockQuantity: productData.stockQuantity,
          hasVariants: productData.hasVariants,
        })
        setVariants(productData.variants || [])
      }
      setCategories(categoriesData)
      setBrands(brandsData)
    } catch (error) {
      console.error('Failed to fetch data:', error)
      toast.error('Failed to load product')
      router.push('/admin/products')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      setFormData(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }))
    } else if (type === 'number') {
      setFormData(prev => ({ ...prev, [name]: parseInt(value) || 0 }))
    } else {
      setFormData(prev => ({ ...prev, [name]: value }))
    }
  }

  const handleVariantInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      setVariantForm(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }))
    } else if (type === 'number') {
      setVariantForm(prev => ({ ...prev, [name]: parseFloat(value) || 0 }))
    } else {
      setVariantForm(prev => ({ ...prev, [name]: value }))
    }
  }

  const openVariantModal = (variant?: Variant) => {
    if (variant) {
      setEditingVariant(variant)
      setVariantForm({
        name: variant.name,
        quantity: variant.quantity,
        price: variant.price,
        sku: variant.sku || '',
        isAvailable: variant.isAvailable,
      })
    } else {
      setEditingVariant(null)
      setVariantForm({ name: '', quantity: '', price: 0, sku: '', isAvailable: true })
    }
    setShowVariantModal(true)
  }

  const handleVariantSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!variantForm.name || !variantForm.quantity || variantForm.price <= 0) {
      toast.error('Please fill all required fields')
      return
    }

    if (editingVariant) {
      setVariants(prev =>
        prev.map(v => v.id === editingVariant.id ? { ...variantForm, id: editingVariant.id } : v)
      )
    } else {
      const newVariant: Variant = {
        id: `temp-${Date.now()}`,
        ...variantForm,
      }
      setVariants(prev => [...prev, newVariant])
    }

    setShowVariantModal(false)
    setEditingVariant(null)
    setVariantForm({ name: '', quantity: '', price: 0, sku: '', isAvailable: true })
  }

  const handleVariantDelete = (id: string) => {
    if (confirm('Delete this variant?')) {
      setVariants(prev => prev.filter(v => v.id !== id))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    if (!formData.name || !formData.categoryId) {
      toast.error('Name and category are required')
      setSaving(false)
      return
    }

    if (formData.hasVariants && variants.length === 0) {
      toast.error('Please add at least one variant for products with variants')
      setSaving(false)
      return
    }

    try {
      const res = await fetch(`/api/admin/products/${productId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          variants: formData.hasVariants ? variants : undefined,
        }),
      })

      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || 'Failed to update product')
      }

      toast.success('Product updated successfully')
      router.push(`/admin/products/${productId}`)
    } catch (error: any) {
      toast.error(error.message || 'Failed to update product')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse flex items-center justify-between">
          <div className="h-8 bg-gray-200 rounded w-1/4" />
        </div>
        <div className="bg-white rounded-2xl shadow-soft p-6 border border-gray-100">
          <div className="h-64 bg-gray-100 rounded-xl" />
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

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/admin/products" className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Edit Product</h1>
            <p className="text-gray-500">{product.name}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Link href={`/admin/products/${productId}`} className="btn-secondary">
            <Eye className="w-4 h-4 mr-2" />
            View
          </Link>
          <button onClick={handleSubmit} disabled={saving} className="btn-primary">
            <Save className="w-4 h-4 mr-2" />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="bg-white rounded-2xl shadow-soft p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Basic Information</h2>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Product Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g., Amul Taaza Toned Milk"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Slug</label>
              <input
                type="text"
                name="slug"
                value={formData.slug}
                onChange={handleInputChange}
                placeholder="auto-generated from name"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
              />
              <p className="text-sm text-gray-500 mt-1">URL-friendly identifier</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Product description..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Category *</label>
                <select
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent bg-white"
                  required
                >
                  <option value="">Select category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Brand</label>
                <select
                  name="brandId"
                  value={formData.brandId}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent bg-white"
                >
                  <option value="">No brand (Local Farm)</option>
                  {brands.map((brand) => (
                    <option key={brand.id} value={brand.id}>{brand.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Main Image URL</label>
              <input
                type="url"
                name="mainImageUrl"
                value={formData.mainImageUrl}
                onChange={handleInputChange}
                placeholder="https://example.com/product-image.jpg"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
              />
              {formData.mainImageUrl && (
                <img src={formData.mainImageUrl} alt="Preview" className="mt-2 max-w-xs rounded-lg border border-gray-200" />
              )}
              <p className="text-sm text-gray-500 mt-1">Optional: Product image for cards and details page</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Stock Quantity</label>
                <input
                  type="number"
                  name="stockQuantity"
                  value={formData.stockQuantity}
                  onChange={handleInputChange}
                  min="0"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                />
              </div>
              <div className="flex items-end space-x-4">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="isFeatured"
                    checked={formData.isFeatured}
                    onChange={handleInputChange}
                    className="w-5 h-5 text-dairy-green border-gray-300 rounded focus:ring-dairy-green"
                  />
                  <span className="text-sm font-medium text-gray-900">Featured Product</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="isAvailable"
                    checked={formData.isAvailable}
                    onChange={handleInputChange}
                    className="w-5 h-5 text-dairy-green border-gray-300 rounded focus:ring-dairy-green"
                  />
                  <span className="text-sm font-medium text-gray-900">Available for Sale</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Variants */}
        <div className="bg-white rounded-2xl shadow-soft p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Product Variants</h2>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                name="hasVariants"
                checked={formData.hasVariants}
                onChange={handleInputChange}
                className="w-5 h-5 text-dairy-green border-gray-300 rounded focus:ring-dairy-green"
              />
              <span className="text-sm font-medium text-gray-900">This product has variants (different sizes/prices)</span>
            </label>
          </div>

          {formData.hasVariants && (
            <div className="space-y-4">
              {variants.length === 0 ? (
                <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-xl">
                  <Plus className="w-10 h-10 mx-auto mb-3 text-gray-300" />
                  <p className="text-gray-500 mb-4">No variants added yet</p>
                  <button
                    type="button"
                    onClick={() => openVariantModal()}
                    className="btn-primary inline-flex items-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add First Variant</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {variants.map((variant) => (
                    <div key={variant.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900">{variant.name}</p>
                        <p className="text-sm text-gray-500">{variant.quantity} • {variant.price > 0 ? `₹${variant.price}` : 'Price not set'}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${variant.isAvailable ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                          {variant.isAvailable ? 'Available' : 'Hidden'}
                        </span>
                        <button
                          type="button"
                          onClick={() => openVariantModal(variant)}
                          className="p-2 text-gray-500 hover:text-dairy-green hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          <Image className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleVariantDelete(variant.id)}
                          className="p-2 text-gray-500 hover:text-red-600 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => openVariantModal()}
                    className="btn-secondary w-full"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Another Variant
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </form>

      {/* Variant Modal */}
      {showVariantModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                {editingVariant ? 'Edit Variant' : 'Add Variant'}
              </h2>
              <button
                onClick={() => { setShowVariantModal(false); setEditingVariant(null); }}
                className="p-2 text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleVariantSubmit} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Variant Name *</label>
                <input
                  type="text"
                  name="name"
                  value={variantForm.name}
                  onChange={handleVariantInputChange}
                  placeholder="e.g., 500ml, 1 Litre, 350g"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Quantity/Size *</label>
                <input
                  type="text"
                  name="quantity"
                  value={variantForm.quantity}
                  onChange={handleVariantInputChange}
                  placeholder="e.g., 500ml, 1L, 350g"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Price (₹) *</label>
                <input
                  type="number"
                  name="price"
                  value={variantForm.price}
                  onChange={handleVariantInputChange}
                  min="0"
                  step="0.5"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">SKU (Optional)</label>
                <input
                  type="text"
                  name="sku"
                  value={variantForm.sku}
                  onChange={handleVariantInputChange}
                  placeholder="e.g., PM-AMUL-500ML"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                />
              </div>

              <div>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="isAvailable"
                    checked={variantForm.isAvailable}
                    onChange={handleVariantInputChange}
                    className="w-5 h-5 text-dairy-green border-gray-300 rounded focus:ring-dairy-green"
                  />
                  <span className="text-sm font-medium text-gray-900">Available for sale</span>
                </label>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => { setShowVariantModal(false); setEditingVariant(null); }}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 btn-primary"
                >
                  {editingVariant ? 'Update Variant' : 'Add Variant'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}