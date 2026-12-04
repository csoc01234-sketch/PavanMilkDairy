'use client'

import React, { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, ArrowLeft, Phone, Star, Shield, Truck, Leaf, ChevronLeft, ChevronRight } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { toast } from 'react-hot-toast'
import { formatCurrency } from '@/lib/utils'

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

export default function ProductDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const { addToCart } = useCart()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedVariant, setSelectedVariant] = useState<{ id: string; name: string; quantity: string; price: number } | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [isAdded, setIsAdded] = useState(false)
  const [imageIndex, setImageIndex] = useState(0)

  useEffect(() => {
    fetch(`/api/products/${slug}`)
      .then(res => {
        if (!res.ok) throw new Error('Product not found')
        return res.json()
      })
      .then(data => {
        setProduct(data)
        if (data.variants && data.variants.length > 0) {
          setSelectedVariant(data.variants[0])
        }
      })
      .catch(err => {
        console.error('Failed to fetch product:', err)
        toast.error('Product not found')
      })
      .finally(() => setLoading(false))
  }, [slug])

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+918522802935'
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`

  const getWhatsAppOrderUrl = () => {
    if (!product || !selectedVariant) return whatsappUrl
    const message = `Hello Pavan Milk Dairy Products,\n\nI want to order:\n*Product:* ${product.name} (${selectedVariant.name})\n*Price:* ₹${selectedVariant.price}\n\nPlease confirm my order.`
    return `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`
  }

  const handleAddToCart = () => {
    if (!product || !selectedVariant) return
    if (!product.isAvailable || product.stockQuantity <= 0) {
      toast.error('Product out of stock')
      return
    }

    addToCart({
      id: `${product.id}-${selectedVariant.id}`,
      productId: product.id,
      variantId: selectedVariant.id,
      name: product.name,
      price: selectedVariant.price,
      quantity,
      imageUrl: product.mainImageUrl || undefined,
      variantName: selectedVariant.name,
    })

    setIsAdded(true)
    toast.success(`${product.name} added to cart!`)

    setTimeout(() => {
      setIsAdded(false)
    }, 2000)
  }

  // Product images (for now using main image multiple times)
  const productImages = product?.mainImageUrl ? [product.mainImageUrl] : [
    'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=800&auto=format&fit=crop&q=80',
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-milk-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse grid lg:grid-cols-2 gap-12">
            <div className="bg-white rounded-2xl h-[500px]"></div>
            <div className="space-y-6">
              <div className="h-8 bg-gray-200 rounded w-1/3"></div>
              <div className="h-12 bg-gray-200 rounded w-2/3"></div>
              <div className="h-32 bg-gray-200 rounded"></div>
              <div className="h-10 bg-gray-200 rounded w-1/2"></div>
              <div className="h-16 bg-gray-200 rounded w-3/4"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-milk-white flex items-center justify-center">
        <div className="text-center px-4">
          <ArrowLeft className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h1>
          <p className="text-gray-500 mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <Link href="/products" className="btn-primary inline-flex items-center space-x-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Products</span>
          </Link>
        </div>
      </div>
    )
  }

  const isGhee = product.category?.name.toLowerCase().includes('ghee') || false

  return (
    <div className="min-h-screen bg-milk-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2 text-sm text-gray-500">
            <li>
              <Link href="/" className="hover:text-dairy-green transition-colors flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Home</span>
              </Link>
            </li>
            <li className="flex items-center space-x-2">
              <span>/</span>
              <Link href="/products" className="hover:text-dairy-green transition-colors">Products</Link>
            </li>
            <li className="flex items-center space-x-2">
              <span>/</span>
              <span className="text-gray-900 font-medium">{product.category?.name}</span>
            </li>
            <li className="flex items-center space-x-2">
              <span>/</span>
              <span className="text-gray-900 font-medium">{product.name}</span>
            </li>
          </ol>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square bg-white rounded-3xl shadow-soft-lg overflow-hidden">
              {product.mainImageUrl ? (
                <img
                  src={product.mainImageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-50">
                  <div className="w-32 h-32 bg-dairy-green/10 rounded-full flex items-center justify-center">
                    <span className="text-5xl font-bold text-dairy-green">{product.name.charAt(0)}</span>
                  </div>
                </div>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 right-4 flex justify-between">
                {product.isFeatured && (
                  <span className="bg-dairy-green text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    Featured
                  </span>
                )}
                {product.brand && (
                  <span className="bg-white/90 backdrop-blur-sm text-gray-700 text-xs font-semibold px-2.5 py-1 rounded-md shadow-sm">
                    {product.brand.name}
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnail Images */}
            {productImages.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {productImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setImageIndex(i)}
                    className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      imageIndex === i ? 'border-dairy-green' : 'border-transparent hover:border-gray-200'
                    }`}
                  >
                    <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Category & Brand */}
            <div className="flex items-center flex-wrap gap-2">
              {product.category && (
                <Link
                  href={`/products?category=${product.category.slug}`}
                  className="text-sm font-medium text-dairy-green hover:underline"
                >
                  {product.category.name}
                </Link>
              )}
              {product.brand && (
                <>
                  <span className="text-gray-400">/</span>
                  <Link
                    href={`/products?brand=${product.brand.name.toLowerCase()}`}
                    className="text-sm font-medium text-gray-600 hover:text-dairy-green"
                  >
                    {product.brand.name}
                  </Link>
                </>
              )}
            </div>

            {/* Product Title */}
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">{product.name}</h1>

            {/* Rating & Availability */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
                <span className="text-gray-600 text-sm">4.9 (128 reviews)</span>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                product.isAvailable && product.stockQuantity > 0
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}>
                {product.isAvailable && product.stockQuantity > 0 ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            {/* Description */}
            {product.description && (
              <p className="text-gray-600 text-lg leading-relaxed">{product.description}</p>
            )}

            {/* Variant Selector */}
            {product.hasVariants && product.variants && product.variants.length > 0 && (
              <div className="border-t border-b border-gray-100 py-6">
                <label className="block text-sm font-semibold text-gray-900 mb-4">Select Variant</label>
                <div className="flex flex-wrap gap-3">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => { setSelectedVariant(variant); setQuantity(1); }}
                      className={`px-5 py-3 rounded-xl border-2 font-medium transition-all text-sm ${
                        selectedVariant?.id === variant.id
                          ? 'border-dairy-green bg-dairy-green/10 text-dairy-green font-bold shadow-sm'
                          : 'border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="font-semibold">{variant.name}</div>
                      {variant.quantity !== variant.name && (
                        <div className="text-xs text-gray-500">{variant.quantity}</div>
                      )}
                      <div className="text-dairy-green font-bold">₹{variant.price}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Price Display */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-sm text-gray-500">Price</span>
                {product.hasVariants && product.variants && product.variants.length > 1 && (
                  <span className="text-sm text-gray-500">per unit</span>
                )}
              </div>
              <div className="text-4xl font-bold text-gray-900">
                ₹{selectedVariant?.price || (product.variants && product.variants[0]?.price) || 0}
              </div>
              <p className="text-sm text-gray-500 mt-2">Inclusive of all taxes</p>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center space-x-4">
              <label className="text-sm font-semibold text-gray-900">Quantity:</label>
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 flex items-center justify-center hover:bg-gray-50 transition-colors"
                  disabled={quantity <= 1}
                >
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-16 h-12 text-center text-lg font-semibold border-x border-gray-200 focus:outline-none"
                  min="1"
                  max={product.stockQuantity}
                />
                <button
                  onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                  className="w-12 h-12 flex items-center justify-center hover:bg-gray-50 transition-colors"
                  disabled={quantity >= product.stockQuantity}
                >
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
              <span className="text-sm text-gray-500">Available: {product.stockQuantity}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              {/* Add to Cart / Order WhatsApp */}
              {isGhee ? (
                <a
                  href={getWhatsAppOrderUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white py-4 px-6 rounded-xl font-semibold text-lg flex items-center justify-center space-x-2 transition-all shadow-lg hover:shadow-xl"
                >
                  <Phone className="w-6 h-6" />
                  <span>Order on WhatsApp</span>
                </a>
              ) : (
                <button
                  onClick={handleAddToCart}
                  disabled={!product.isAvailable || product.stockQuantity <= 0 || isAdded}
                  className={`flex-1 py-4 px-6 rounded-xl font-semibold text-lg flex items-center justify-center space-x-2 transition-all shadow-lg ${
                    isAdded
                      ? 'bg-green-600 text-white'
                      : product.isAvailable && product.stockQuantity > 0
                      ? 'bg-dairy-green hover:bg-dairy-green/90 text-white hover:shadow-xl'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Added to Cart</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-6 h-6" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>
              )}

              {/* WhatsApp Button (always show) */}
              <a
                href={getWhatsAppOrderUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white py-4 px-6 rounded-xl font-semibold text-lg flex items-center justify-center space-x-2 transition-all"
              >
                <Phone className="w-6 h-6" />
                <span>WhatsApp Order</span>
              </a>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-100">
              {[
                { icon: Leaf, title: '100% Fresh', desc: 'Daily farm fresh' },
                { icon: Shield, title: 'Quality Assured', desc: 'FSSAI certified' },
                { icon: Truck, title: 'Free Delivery', desc: 'On orders above ₹999' },
                { icon: Star, title: 'Easy Returns', desc: 'No questions asked' },
              ].map((feature, i) => (
                <div key={i} className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-dairy-green/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-dairy-green" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{feature.title}</p>
                    <p className="text-sm text-gray-500">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16">
          <div className="border border-gray-200 rounded-2xl overflow-hidden">
            <div className="flex border-b border-gray-200">
              {['Description', 'Nutritional Info', 'Delivery Info', 'Reviews'].map((tab) => (
                <button
                  key={tab}
                  className="flex-1 py-4 px-6 text-center font-medium text-gray-600 hover:text-dairy-green hover:bg-gray-50 transition-colors border-b-2 border-transparent"
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Product Description</h3>
              <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                {product.description || 'This premium dairy product is sourced directly from our trusted local farms and partner brands. Every product undergoes rigorous quality checks to ensure you receive only the freshest, most nutritious dairy products at your doorstep.'}
              </p>

              <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">Nutritional Information (per 100ml/g)</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Nutrient</th>
                      <th className="text-right py-3 px-4 font-semibold text-gray-900">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {[
                      ['Energy', '60-80 kcal'],
                      ['Protein', '3-4g'],
                      ['Fat', '3-5g'],
                      ['Carbohydrates', '4-5g'],
                      ['Calcium', '120-150mg'],
                    ].map(([nutrient, amount]) => (
                      <tr key={nutrient}>
                        <td className="py-3 px-4 text-gray-600">{nutrient}</td>
                        <td className="py-3 px-4 text-right font-medium text-gray-900">{amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">Delivery Information</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Delivery Schedule</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center space-x-2"><Truck className="w-4 h-4 text-dairy-green" /><span>Daily delivery: 5:00 AM - 8:00 AM</span></li>
                    <li className="flex items-center space-x-2"><Truck className="w-4 h-4 text-dairy-green" /><span>Alternate day delivery available</span></li>
                    <li className="flex items-center space-x-2"><Truck className="w-4 h-4 text-dairy-green" /><span>Custom schedules on request</span></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Delivery Areas</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center space-x-2"><Truck className="w-4 h-4 text-dairy-green" /><span>All areas within Pune city limits</span></li>
                    <li className="flex items-center space-x-2"><Truck className="w-4 h-4 text-dairy-green" /><span>Free delivery on orders above ₹999</span></li>
                    <li className="flex items-center space-x-2"><Truck className="w-4 h-4 text-dairy-green" /><span>Standard delivery charge: ₹50</span></li>
                  </ul>
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">Customer Reviews</h3>
              <div className="space-y-6">
                {[
                  { name: 'Priya S.', rating: 5, date: '2 days ago', text: 'Always fresh and on time! The local curd is the best I\'ve tasted in Pune.' },
                  { name: 'Rahul K.', rating: 5, date: '1 week ago', text: 'Great service. The ghee is pure and aromatic. Highly recommended for daily use.' },
                  { name: 'Anjali M.', rating: 4, date: '2 weeks ago', text: 'Good quality milk. Delivery team is very polite. Would love more brand options.' },
                ].map((review, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <p className="font-semibold text-gray-900">{review.name}</p>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        {[...Array(review.rating)].map((_, j) => (
                          <Star key={j} className="w-4 h-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}