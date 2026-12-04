'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ShoppingCart, Trash2, Plus, Minus, ArrowLeft, Phone, Star, Shield, Truck, Leaf, CheckCircle } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { toast } from 'react-hot-toast'
import { formatCurrency, getWhatsAppUrl, generateWhatsAppMessage } from '@/lib/utils'

interface CartItem {
  id: string
  productId: string
  variantId?: string
  name: string
  price: number
  quantity: number
  imageUrl?: string
  variantName?: string
}

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart()
  const [deliveryCharge, setDeliveryCharge] = useState(50)
  const [freeDeliveryThreshold] = useState(999)
  const [appliedOffer, setAppliedOffer] = useState<string | null>(null)
  const [discount, setDiscount] = useState(0)

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+918522802935'
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`

  const subtotal = getCartTotal()
  const isFreeDelivery = subtotal >= freeDeliveryThreshold
  const finalDeliveryCharge = isFreeDelivery ? 0 : deliveryCharge
  const total = subtotal + finalDeliveryCharge - discount

  // Generate WhatsApp message for cart
  const cartWhatsAppMessage = generateWhatsAppMessage({
    customerName: '',
    products: cartItems.map(item =>
      `${item.name}${item.variantName ? ` (${item.variantName})` : ''} x ${item.quantity} - ₹${item.price * item.quantity}`
    ).join('\n'),
    total,
    deliveryArea: '',
    address: ''
  })

  const cartWhatsAppUrl = getWhatsAppUrl(cartWhatsAppMessage)

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-milk-white py-20 flex items-center justify-center">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
            <ShoppingCart className="w-12 h-12 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Your Cart is Empty</h1>
          <p className="text-gray-500 mb-8">Looks like you haven't added any products yet.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products" className="btn-primary">
              Continue Shopping
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary">
              Order on WhatsApp
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-milk-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
            <p className="text-gray-600 mt-1">{cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart</p>
          </div>
          <Link href="/products" className="text-dairy-green hover:underline flex items-center space-x-1">
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Shopping</span>
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
              {/* Cart Header */}
              <div className="hidden md:grid grid-cols-6 gap-4 px-6 py-4 border-b border-gray-100 text-sm font-semibold text-gray-500">
                <div className="col-span-2">Product</div>
                <div className="text-center">Variant</div>
                <div className="text-center">Price</div>
                <div className="text-center">Quantity</div>
                <div className="text-right">Total</div>
                <div></div>
              </div>

              {/* Cart Items */}
              <div className="divide-y divide-gray-100">
                {cartItems.map((item) => (
                  <div key={item.id} className="md:grid grid-cols-6 gap-4 px-6 py-5 items-center">
                    {/* Product Info */}
                    <div className="col-span-2 flex items-center space-x-4">
                      <div className="w-20 h-20 bg-gray-50 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0">
                        {item.imageUrl ? (
                          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-3xl font-bold text-dairy-green">{item.name.charAt(0)}</span>
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{item.name}</h3>
                        {item.variantName && (
                          <p className="text-sm text-gray-500">{item.variantName}</p>
                        )}
                      </div>
                    </div>

                    {/* Variant - Mobile */}
                    <div className="md:hidden flex justify-center">
                      {item.variantName && (
                        <span className="text-sm text-gray-500">{item.variantName}</span>
                      )}
                    </div>

                    {/* Price */}
                    <div className="text-center md:hidden order-last mb-4">
                      <p className="font-semibold text-gray-900">{formatCurrency(item.price)}</p>
                      <p className="text-xs text-gray-500">each</p>
                    </div>
                    <div className="hidden md:table-cell text-center">
                      {formatCurrency(item.price)}
                    </div>

                    {/* Quantity */}
                    <div className="flex items-center justify-center space-x-3">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="w-9 h-9 rounded-xl border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                      >
                        <Minus className="w-4 h-4 text-gray-600" />
                      </button>
                      <span className="w-10 text-center font-semibold text-gray-900">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-9 h-9 rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center justify-center transition-colors"
                      >
                        <Plus className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>

                    {/* Line Total */}
                    <div className="text-right md:table-cell">
                      <p className="font-bold text-gray-900 text-lg">{formatCurrency(item.price * item.quantity)}</p>
                    </div>

                    {/* Remove */}
                    <div className="md:hidden flex justify-end">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="hidden md:table-cell">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Mobile Layout */}
                    <div className="md:hidden col-span-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-sm text-gray-500">Qty: {item.quantity}</span>
                        <span className="font-semibold text-gray-900">{formatCurrency(item.price * item.quantity)}</span>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 text-sm font-medium"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Cart Footer Actions */}
              <div className="px-6 py-4 border-t border-gray-100 flex flex-wrap gap-4">
                <button
                  onClick={() => { if (confirm('Clear all items?')) clearCart() }}
                  className="text-gray-500 hover:text-red-500 font-medium text-sm flex items-center space-x-1"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Clear Cart</span>
                </button>
                <Link
                  href="/products"
                  className="text-dairy-green hover:underline font-medium text-sm flex items-center space-x-1 ml-auto"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Continue Shopping</span>
                </Link>
              </div>
            </div>

            {/* WhatsApp Order Button */}
            <a
              href={cartWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 block w-full bg-green-600 hover:bg-green-700 text-white py-4 px-6 rounded-xl font-semibold text-lg flex items-center justify-center space-x-2 transition-all shadow-lg hover:shadow-xl"
            >
              <Phone className="w-6 h-6" />
              <span>Order via WhatsApp</span>
            </a>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-soft p-6 sticky top-28">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({cartItems.length} items)</span>
                  <span className="font-medium text-gray-900">{formatCurrency(subtotal)}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Delivery Charge</span>
                  <span className="font-medium text-gray-900">
                    {isFreeDelivery ? (
                      <span className="text-green-600">FREE</span>
                    ) : (
                      formatCurrency(finalDeliveryCharge)
                    )}
                  </span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({appliedOffer})</span>
                    <span className="font-medium">-{formatCurrency(discount)}</span>
                  </div>
                )}

                <div className="border-t border-gray-100 pt-4">
                  <div className="flex justify-between text-lg">
                    <span className="font-bold text-gray-900">Total</span>
                    <span className="font-bold text-dairy-green text-xl">{formatCurrency(total)}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 text-right">Inclusive of all taxes</p>
                </div>
              </div>

              {/* Delivery Info */}
              <div className="bg-dairy-green/5 rounded-xl p-4 mb-6">
                <div className="flex items-center space-x-2 text-dairy-green mb-2">
                  <Truck className="w-5 h-5" />
                  <span className="font-semibold">Delivery Info</span>
                </div>
                <p className="text-sm text-gray-600">
                  {isFreeDelivery
                    ? '🎉 Free delivery on orders above ₹999!'
                    : `Add ₹${freeDeliveryThreshold - subtotal} more for free delivery`}
                </p>
              </div>

              {/* Coupon Code */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-900 mb-2">Coupon Code</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter code"
                    className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                  />
                  <button className="px-4 py-3 bg-dairy-green text-white rounded-xl font-medium hover:bg-dairy-green/90 transition-colors">
                    Apply
                  </button>
                </div>
              </div>

              {/* Checkout Button */}
              <Link
                href="/checkout"
                className="w-full btn-primary py-4 text-lg font-semibold block text-center"
              >
                Proceed to Checkout
              </Link>

              {/* Security Badges */}
              <div className="mt-6 pt-6 border-t border-gray-100 grid grid-cols-3 gap-4 text-center">
                <div className="flex flex-col items-center space-y-1">
                  <Shield className="w-5 h-5 text-dairy-green" />
                  <span className="text-xs text-gray-500">Secure</span>
                </div>
                <div className="flex flex-col items-center space-y-1">
                  <Truck className="w-5 h-5 text-dairy-green" />
                  <span className="text-xs text-gray-500">Fast Delivery</span>
                </div>
                <div className="flex flex-col items-center space-y-1">
                  <Leaf className="w-5 h-5 text-dairy-green" />
                  <span className="text-xs text-gray-500">Fresh Daily</span>
                </div>
              </div>

              {/* WhatsApp Alternative */}
              <a
                href={cartWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white py-3 px-6 rounded-xl font-semibold text-center block transition-all flex items-center justify-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>Order via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}