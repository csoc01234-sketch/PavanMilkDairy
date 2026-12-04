'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, CreditCard, Truck, Shield, Check, Phone, AlertCircle } from 'lucide-react'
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

interface DeliveryArea {
  id: string
  name: string
  city?: string
  state?: string
  deliveryCharge: number
  minimumOrder: number
  isAvailable: boolean
}

interface FormData {
  fullName: string
  phone: string
  email: string
  deliveryAddress: string
  houseNumber: string
  street: string
  landmark: string
  deliveryAreaId: string
  specialInstructions: string
  paymentMethod: 'COD' | 'UPI' | 'CARD'
}

const initialFormData: FormData = {
  fullName: '',
  phone: '',
  email: '',
  deliveryAddress: '',
  houseNumber: '',
  street: '',
  landmark: '',
  deliveryAreaId: '',
  specialInstructions: '',
  paymentMethod: 'COD',
}

export default function CheckoutPage() {
  const router = useRouter()
  const { cartItems, getCartTotal, clearCart } = useCart()
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [deliveryAreas, setDeliveryAreas] = useState<DeliveryArea[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [selectedArea, setSelectedArea] = useState<DeliveryArea | null>(null)
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'UPI' | 'CARD'>('COD')
  const [agreedToTerms, setAgreedToTerms] = useState(false)

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+918522802935'
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`

  useEffect(() => {
    if (cartItems.length === 0) {
      router.push('/cart')
      return
    }
    fetchDeliveryAreas()
  }, [cartItems.length])

  const fetchDeliveryAreas = async () => {
    try {
      const res = await fetch('/api/delivery-areas')
      const data = await res.json()
      const availableAreas = data.filter((a: DeliveryArea) => a.isAvailable)
      setDeliveryAreas(availableAreas)
    } catch (error) {
      // Mock delivery areas
      setDeliveryAreas([
        { id: 'area-1', name: 'Central Area', city: 'Pune', deliveryCharge: 50, minimumOrder: 500, isAvailable: true },
        { id: 'area-2', name: 'East Area', city: 'Pune', deliveryCharge: 50, minimumOrder: 500, isAvailable: true },
        { id: 'area-3', name: 'West Area', city: 'Pune', deliveryCharge: 50, minimumOrder: 500, isAvailable: true },
        { id: 'area-4', name: 'North Area', city: 'Pune', deliveryCharge: 70, minimumOrder: 500, isAvailable: true },
        { id: 'area-5', name: 'South Area', city: 'Pune', deliveryCharge: 70, minimumOrder: 500, isAvailable: true },
      ])
    } finally {
      setLoading(false)
    }
  }

  // Update selected area when deliveryAreaId changes
  useEffect(() => {
    if (formData.deliveryAreaId) {
      const area = deliveryAreas.find(a => a.id === formData.deliveryAreaId)
      setSelectedArea(area || null)
    } else {
      setSelectedArea(null)
    }
  }, [formData.deliveryAreaId, deliveryAreas])

  const subtotal = getCartTotal()
  const deliveryCharge = selectedArea?.deliveryCharge || 50
  const freeDeliveryThreshold = 999
  const isFreeDelivery = subtotal >= freeDeliveryThreshold
  const finalDeliveryCharge = isFreeDelivery ? 0 : deliveryCharge
  const total = subtotal + finalDeliveryCharge

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validation
    if (!formData.fullName.trim()) {
      toast.error('Please enter your full name')
      return
    }
    if (!formData.phone.trim()) {
      toast.error('Please enter your phone number')
      return
    }
    if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      toast.error('Please enter a valid 10-digit phone number')
      return
    }
    if (!formData.deliveryAddress.trim()) {
      toast.error('Please enter your delivery address')
      return
    }
    if (!formData.houseNumber.trim()) {
      toast.error('Please enter house/flat number')
      return
    }
    if (!formData.street.trim()) {
      toast.error('Please enter street/area')
      return
    }
    if (!formData.deliveryAreaId) {
      toast.error('Please select your delivery area')
      return
    }
    if (!selectedArea?.isAvailable) {
      toast.error('Selected delivery area is currently unavailable')
      return
    }
    if (!agreedToTerms) {
      toast.error('Please agree to terms and conditions')
      return
    }

    setSubmitting(true)

    try {
      // Create order via API
      const orderData = {
        customerName: formData.fullName.trim(),
        customerPhone: formData.phone.trim(),
        customerEmail: formData.email.trim(),
        deliveryAddress: formData.deliveryAddress.trim(),
        deliveryHouseNumber: formData.houseNumber.trim(),
        deliveryStreet: formData.street.trim(),
        deliveryLandmark: formData.landmark.trim(),
        deliveryAreaId: formData.deliveryAreaId,
        deliveryAreaName: selectedArea?.name || '',
        specialInstructions: formData.specialInstructions.trim(),
        paymentMethod: paymentMethod,
        items: cartItems.map(item => ({
          productId: item.productId,
          variantId: item.variantId,
          productName: item.name,
          productPrice: item.price,
          quantity: item.quantity,
        })),
        subtotal,
        deliveryCharge: finalDeliveryCharge,
        totalAmount: total,
      }

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to create order')
      }

      // Clear cart after successful order
      clearCart()

      // Redirect to success page
      router.push(`/order/success?orderId=${data.order.id}`)
    } catch (error: any) {
      toast.error(error.message || 'Failed to place order. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  // WhatsApp message for order
  const orderWhatsAppMessage = generateWhatsAppMessage({
    customerName: formData.fullName,
    products: cartItems.map(item =>
      `${item.name}${item.variantName ? ` (${item.variantName})` : ''} x ${item.quantity} - ₹${item.price * item.quantity}`
    ).join('\n'),
    total,
    deliveryArea: selectedArea?.name || '',
    address: `${formData.houseNumber}, ${formData.street}, ${formData.deliveryAddress}`
  })

  const orderWhatsAppUrl = getWhatsAppUrl(orderWhatsAppMessage)

  if (loading || cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-milk-white py-20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-dairy-green border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading checkout...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-milk-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link href="/cart" className="inline-flex items-center space-x-2 text-dairy-green hover:underline mb-4">
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Cart</span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
          <p className="text-gray-600 mt-1">Enter your details to complete your order</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            <form onSubmit={handleSubmit}>
              {/* Contact Information */}
              <div className="bg-white rounded-2xl shadow-soft p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                  <Phone className="w-6 h-6 text-dairy-green" />
                  <span>Contact Information</span>
                </h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="10 digit mobile number"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                      required
                      maxLength={10}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">Email (Optional)</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="bg-white rounded-2xl shadow-soft p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                  <Truck className="w-6 h-6 text-dairy-green" />
                  <span>Delivery Address</span>
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">Delivery Area *</label>
                    <select
                      name="deliveryAreaId"
                      value={formData.deliveryAreaId}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent bg-white"
                      required
                    >
                      <option value="">Select your delivery area</option>
                      {deliveryAreas.map((area) => (
                        <option key={area.id} value={area.id} disabled={!area.isAvailable}>
                          {area.name} - {area.city} {area.state ? `, ${area.state}` : ''}
                          {area.deliveryCharge > 0 && ` (₹${area.deliveryCharge} delivery)`}
                          {!area.isAvailable && ' - Currently Unavailable'}
                        </option>
                      ))}
                    </select>
                    {selectedArea && !selectedArea.isAvailable && (
                      <p className="mt-2 text-red-500 text-sm flex items-center space-x-1">
                        <AlertCircle className="w-4 h-4" />
                        <span>This area is currently unavailable for delivery</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">House/Flat Number *</label>
                    <input
                      type="text"
                      name="houseNumber"
                      value={formData.houseNumber}
                      onChange={handleInputChange}
                      placeholder="e.g., A-402, Flat 101"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">Street/Area *</label>
                    <input
                      type="text"
                      name="street"
                      value={formData.street}
                      onChange={handleInputChange}
                      placeholder="e.g., MG Road, Baner"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">Complete Address *</label>
                    <textarea
                      name="deliveryAddress"
                      value={formData.deliveryAddress}
                      onChange={handleInputChange}
                      placeholder="Full address with building name, landmark, etc."
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">Landmark (Optional)</label>
                    <input
                      type="text"
                      name="landmark"
                      value={formData.landmark}
                      onChange={handleInputChange}
                      placeholder="e.g., Near HDFC Bank, Opposite Metro Station"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">Special Instructions (Optional)</label>
                    <textarea
                      name="specialInstructions"
                      value={formData.specialInstructions}
                      onChange={handleInputChange}
                      placeholder="Any delivery instructions (e.g., leave at gate, call before delivery)"
                      rows={2}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-2xl shadow-soft p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                  <CreditCard className="w-6 h-6 text-dairy-green" />
                  <span>Payment Method</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { value: 'COD', label: 'Cash on Delivery', desc: 'Pay when you receive', icon: '💵' },
                    { value: 'UPI', label: 'UPI Payment', desc: 'Scan QR or enter UPI ID', icon: '📱' },
                    { value: 'CARD', label: 'Card / Net Banking', desc: 'Secure online payment', icon: '💳' },
                  ].map((method) => (
                    <label
                      key={method.value}
                      className={`relative cursor-pointer p-4 rounded-xl border-2 transition-all ${
                        paymentMethod === method.value
                          ? 'border-dairy-green bg-dairy-green/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.value}
                        checked={paymentMethod === method.value}
                        onChange={(e) => setPaymentMethod(e.target.value as 'COD' | 'UPI' | 'CARD')}
                        className="sr-only"
                      />
                      <div className="flex items-center space-x-3">
                        <span className="text-3xl">{method.icon}</span>
                        <div>
                          <p className="font-semibold text-gray-900">{method.label}</p>
                          <p className="text-sm text-gray-500">{method.desc}</p>
                        </div>
                      </div>
                      {paymentMethod === method.value && (
                        <div className="absolute top-2 right-2 w-5 h-5 bg-dairy-green text-white rounded-full flex items-center justify-center">
                          <Check className="w-3 h-3" />
                        </div>
                      )}
                    </label>
                  ))}
                </div>

                {paymentMethod !== 'COD' && (
                  <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                    <p className="text-sm text-gray-600">
                      <strong>Note:</strong> Online payment integration will redirect you to the payment gateway.
                      For now, please select Cash on Delivery or use WhatsApp to place your order.
                    </p>
                  </div>
                )}
              </div>

              {/* Terms & Conditions */}
              <div className="bg-white rounded-2xl shadow-soft p-6">
                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="w-5 h-5 mt-0.5 text-dairy-green border-gray-300 rounded focus:ring-dairy-green"
                    required
                  />
                  <div className="text-sm text-gray-600">
                    I agree to the <Link href="/terms" className="text-dairy-green hover:underline">Terms & Conditions</Link> and <Link href="/privacy" className="text-dairy-green hover:underline">Privacy Policy</Link>
                  </div>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full btn-primary py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <span className="flex items-center justify-center space-x-2">
                    <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Placing Order...</span>
                  </span>
                ) : (
                  `Place Order - ${formatCurrency(total)}`
                )}
              </button>

              {/* WhatsApp Alternative */}
              <a
                href={orderWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 w-full border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white py-3 px-6 rounded-xl font-semibold text-center block transition-all flex items-center justify-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>Order via WhatsApp Instead</span>
              </a>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-soft p-6 sticky top-28">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6 max-h-60 overflow-y-auto pr-2">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-start space-x-3">
                    <div className="w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden">
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-2xl font-bold text-dairy-green">{item.name.charAt(0)}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate">{item.name}</p>
                      {item.variantName && (
                        <p className="text-sm text-gray-500">{item.variantName}</p>
                      )}
                      <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-semibold text-gray-900">{formatCurrency(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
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
                <div className="border-t border-gray-100 pt-4">
                  <div className="flex justify-between text-lg">
                    <span className="font-bold text-gray-900">Total</span>
                    <span className="font-bold text-dairy-green text-xl">{formatCurrency(total)}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 text-right">Inclusive of all taxes</p>
                </div>
              </div>

              {/* Security */}
              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
                  <Shield className="w-5 h-5 text-dairy-green" />
                  <span>Secure & Safe Payment</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>No hidden charges</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}