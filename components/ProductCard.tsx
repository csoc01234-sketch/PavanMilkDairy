'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Check, Phone } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { toast } from 'react-hot-toast'

interface ProductVariant {
  id: string
  name: string
  quantity: string
  price: number
}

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
  variants?: ProductVariant[]
  category?: {
    name: string
  }
  brand?: {
    name: string
  } | null
}

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart()
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product.variants && product.variants.length > 0 ? product.variants[0] : null
  )
  const [isAdded, setIsAdded] = useState(false)

  // Default product price logic
  const currentPrice = selectedVariant
    ? selectedVariant.price
    : 0 // Will display custom options if no variant price exists

  const isGhee = product.category?.name.toLowerCase().includes('ghee') || false

  const handleAddToCart = () => {
    if (!product.isAvailable || product.stockQuantity <= 0) {
      toast.error('Product out of stock')
      return
    }

    addToCart({
      id: `${product.id}-${selectedVariant?.id || 'default'}`,
      productId: product.id,
      variantId: selectedVariant?.id,
      name: product.name,
      price: currentPrice,
      quantity: 1,
      imageUrl: product.mainImageUrl || undefined,
      variantName: selectedVariant?.name,
    })

    setIsAdded(true)
    toast.success(`${product.name} added to cart!`)

    setTimeout(() => {
      setIsAdded(false)
    }, 2000)
  }

  // Create WhatsApp message for Ghee or direct order
  const getWhatsAppOrderUrl = () => {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+918522802935'
    const variantStr = selectedVariant ? ` (${selectedVariant.name})` : ''
    const message = `Hello Pavan Milk Dairy Products,\n\nI want to order:\n*Product:* ${product.name}${variantStr}\n*Price:* ₹${currentPrice}\n\nPlease confirm my order.`
    return `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`
  }

  return (
    <div className="bg-white rounded-2xl shadow-soft hover:shadow-soft-lg transition-all duration-300 border border-gray-100 flex flex-col overflow-hidden group">
      {/* Product Image */}
      <div className="relative h-48 w-full bg-gray-50 flex items-center justify-center overflow-hidden">
        {product.mainImageUrl ? (
          <img
            src={product.mainImageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-20 h-20 bg-dairy-green/10 rounded-full flex items-center justify-center">
            <span className="text-3xl font-bold text-dairy-green">
              {product.name.charAt(0)}
            </span>
          </div>
        )}

        {/* Featured Badge */}
        {product.isFeatured && (
          <span className="absolute top-3 left-3 bg-dairy-green text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
            Featured
          </span>
        )}

        {/* Category / Brand Badge */}
        {product.brand && (
          <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-700 text-xs font-semibold px-2.5 py-1 rounded-md shadow-sm">
            {product.brand.name}
          </span>
        )}
      </div>

      {/* Product Content */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="mb-2">
          {product.category && (
            <span className="text-xs font-medium text-dairy-green uppercase tracking-wider">
              {product.category.name}
            </span>
          )}
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-bold text-gray-900 text-lg hover:text-dairy-green transition-colors line-clamp-1 mt-1">
              {product.name}
            </h3>
          </Link>
        </div>

        {product.description && (
          <p className="text-gray-500 text-xs mb-4 line-clamp-2">
            {product.description}
          </p>
        )}

        {/* Variants Selector */}
        {product.hasVariants && product.variants && product.variants.length > 0 && (
          <div className="mb-4">
            <label className="text-xs text-gray-500 font-medium block mb-1.5">
              Select Variant:
            </label>
            <div className="flex flex-wrap gap-1.5">
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  onClick={() => setSelectedVariant(variant)}
                  className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-all ${
                    selectedVariant?.id === variant.id
                      ? 'border-dairy-green bg-dairy-green/10 text-dairy-green font-bold'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {variant.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-400 block">Price</span>
            <span className="text-xl font-bold text-gray-900">
              ₹{currentPrice}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2">
            {isGhee ? (
              <a
                href={getWhatsAppOrderUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white p-2.5 rounded-xl font-medium text-xs flex items-center space-x-1.5 transition-all shadow-md hover:shadow-lg"
              >
                <Phone className="w-4 h-4" />
                <span className="hidden sm:inline">Order WhatsApp</span>
              </a>
            ) : (
              <button
                onClick={handleAddToCart}
                disabled={!product.isAvailable || product.stockQuantity <= 0}
                className={`p-2.5 rounded-xl font-medium text-xs flex items-center space-x-1.5 transition-all shadow-md hover:shadow-lg ${
                  isAdded
                    ? 'bg-green-600 text-white'
                    : product.isAvailable && product.stockQuantity > 0
                    ? 'bg-dairy-green hover:bg-dairy-green/90 text-white'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}