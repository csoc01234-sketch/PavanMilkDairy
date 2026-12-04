'use client'

import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle, Truck, Phone, Clock, ArrowLeft, Download, Share2 } from 'lucide-react'
import { formatCurrency, getWhatsAppUrl, generateWhatsAppMessage } from '@/lib/utils'
import { toast } from 'react-hot-toast'

interface Order {
  id: string
  orderNumber: string
  customerName: string
  customerPhone: string
  deliveryAddress: string
  deliveryHouseNumber?: string
  deliveryStreet?: string
  deliveryLandmark?: string
  deliveryAreaName: string
  orderStatus: string
  paymentMethod: string
  paymentStatus: string
  subtotal: number
  deliveryCharge: number
  discount: number
  tax: number
  totalAmount: number
  createdAt: string
  items: OrderItem[]
}

interface OrderItem {
  id: string
  productName: string
  productPrice: number
  quantity: number
  totalPrice: number
  variantName?: string
}

export default function OrderSuccessPage() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get('orderId')
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+918522802935'
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`

  useEffect(() => {
    if (!orderId) {
      setError('Order ID not found')
      setLoading(false)
      return
    }

    fetch(`/api/orders?orderId=${orderId}`)
      .then(res => {
        if (!res.ok) throw new Error('Order not found')
        return res.json()
      })
      .then(data => {
        setOrder(data)
        setLoading(false)
      })
      .catch(err => {
        setError('Failed to load order details')
        setLoading(false)
        console.error(err)
      })
  }, [orderId])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-100 text-yellow-800'
      case 'CONFIRMED': return 'bg-blue-100 text-blue-800'
      case 'PREPARING': return 'bg-purple-100 text-purple-800'
      case 'OUT_FOR_DELIVERY': return 'bg-orange-100 text-orange-800'
      case 'DELIVERED': return 'bg-green-100 text-green-800'
      case 'CANCELLED': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDING': return <Clock className="w-4 h-4" />
      case 'CONFIRMED': return <CheckCircle className="w-4 h-4" />
      case 'PREPARING': return <Truck className="w-4 h-4" />
      case 'OUT_FOR_DELIVERY': return <Truck className="w-4 h-4" />
      case 'DELIVERED': return <CheckCircle className="w-4 h-4" />
      case 'CANCELLED': return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
      default: return <Clock className="w-4 h-4" />
    }
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  // Generate WhatsApp message for order tracking
  const trackingWhatsAppMessage = order ? generateWhatsAppMessage({
    customerName: order.customerName,
    products: order.items.map(item =>
      `${item.productName}${item.variantName ? ` (${item.variantName})` : ''} x ${item.quantity} - ₹${item.totalPrice}`
    ).join('\n'),
    total: order.totalAmount,
    deliveryArea: order.deliveryAreaName,
    address: `${order.deliveryHouseNumber}, ${order.deliveryStreet}, ${order.deliveryAddress}`
  }) : ''

  const trackingWhatsAppUrl = getWhatsAppUrl(trackingWhatsAppMessage)

  if (loading) {
    return (
      <div className="min-h-screen bg-milk-white py-20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-dairy-green border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading order details...</p>
        </div>
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-milk-white py-20 flex items-center justify-center">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Order Not Found</h1>
          <p className="text-gray-500 mb-6">{error || 'The order you\'re looking for doesn\'t exist.'}</p>
          <Link href="/" className="btn-primary inline-flex items-center space-x-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-milk-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="w-24 h-24 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Order Placed Successfully!</h1>
          <p className="text-gray-600 text-lg">Thank you for your order, {order.customerName}!</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Order Details */}
          <div className="space-y-6">
            {/* Order Status Card */}
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Order Status</h2>
                <span className={`${getStatusColor(order.orderStatus)} px-4 py-2 rounded-full font-semibold text-sm flex items-center space-x-2`}>
                  {getStatusIcon(order.orderStatus)}
                  <span>{order.orderStatus.replace(/_/g, ' ')}</span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-sm text-gray-500">Order Number</p>
                  <p className="font-semibold text-gray-900 text-lg">{order.orderNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Order Date</p>
                  <p className="font-semibold text-gray-900">{formatDate(order.createdAt)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Payment Method</p>
                  <p className="font-semibold text-gray-900 capitalize">{order.paymentMethod.toLowerCase()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Payment Status</p>
                  <p className={`font-semibold ${order.paymentStatus === 'COMPLETED' ? 'text-green-600' : 'text-yellow-600'}`}>
                    {order.paymentStatus}
                  </p>
                </div>
              </div>

              {/* Timeline */}
              <div className="border-t border-gray-100 pt-6">
                <h3 className="font-semibold text-gray-900 mb-4">Delivery Timeline</h3>
                <div className="space-y-4">
                  {[
                    { status: 'PENDING', label: 'Order Placed', time: order.createdAt, completed: true },
                    { status: 'CONFIRMED', label: 'Order Confirmed', time: null, completed: ['PENDING', 'CONFIRMED', 'PREPARING', 'OUT_FOR_DELIVERY', 'DELIVERED'].indexOf(order.orderStatus) >= 1 },
                    { status: 'PREPARING', label: 'Preparing', time: null, completed: ['PENDING', 'CONFIRMED', 'PREPARING', 'OUT_FOR_DELIVERY', 'DELIVERED'].indexOf(order.orderStatus) >= 2 },
                    { status: 'OUT_FOR_DELIVERY', label: 'Out for Delivery', time: null, completed: ['PENDING', 'CONFIRMED', 'PREPARING', 'OUT_FOR_DELIVERY', 'DELIVERED'].indexOf(order.orderStatus) >= 3 },
                    { status: 'DELIVERED', label: 'Delivered', time: null, completed: order.orderStatus === 'DELIVERED' },
                  ].map((step, index) => (
                    <div key={step.status} className="flex items-start space-x-4">
                      <div className="relative flex-shrink-0">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                          step.completed ? 'bg-dairy-green border-dairy-green text-white' : 'bg-white border-gray-300 text-gray-400'
                        }`}>
                          {step.completed ? (
                            <CheckCircle className="w-5 h-5" />
                          ) : (
                            <div className="w-2 h-2 bg-gray-300 rounded-full" />
                          )}
                        </div>
                        {index < 4 && (
                          <div className="absolute left-3.5 top-8 bottom-0 w-0.5 bg-gray-200" />
                        )}
                      </div>
                      <div className="flex-1 pt-1">
                        <p className={`font-medium ${step.completed ? 'text-gray-900' : 'text-gray-500'}`}>{step.label}</p>
                        {step.time && (
                          <p className="text-sm text-gray-500">{formatDate(step.time)}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                <Truck className="w-6 h-6 text-dairy-green" />
                <span>Delivery Address</span>
              </h2>
              <div className="space-y-1 text-gray-700">
                <p className="font-semibold">{order.customerName}</p>
                <p>{order.customerPhone}</p>
                <p>{order.deliveryHouseNumber}, {order.deliveryStreet}</p>
                <p>{order.deliveryAddress}</p>
                {order.deliveryLandmark && <p>Landmark: {order.deliveryLandmark}</p>}
                <p>{order.deliveryAreaName}</p>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                <svg className="w-6 h-6 text-dairy-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span>Order Items ({order.items.length})</span>
              </h2>
              <div className="space-y-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                    <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-3xl font-bold text-dairy-green">{item.productName.charAt(0)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900">{item.productName}</p>
                      {item.variantName && <p className="text-sm text-gray-500">{item.variantName}</p>}
                      <p className="text-sm text-gray-600">Qty: {item.quantity} × {formatCurrency(item.productPrice)}</p>
                    </div>
                    <span className="font-bold text-gray-900">{formatCurrency(item.totalPrice)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary & Actions */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-soft p-6 sticky top-28">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({order.items.length} items)</span>
                  <span className="font-medium text-gray-900">{formatCurrency(order.subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Charge</span>
                  <span className="font-medium text-gray-900">
                    {order.deliveryCharge === 0 ? 'FREE' : formatCurrency(order.deliveryCharge)}
                  </span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span className="font-medium">-{formatCurrency(order.discount)}</span>
                  </div>
                )}
                {order.tax > 0 && (
                  <div className="flex justify-between text-gray-600">
                    <span>Tax</span>
                    <span className="font-medium text-gray-900">{formatCurrency(order.tax)}</span>
                  </div>
                )}
                <div className="border-t border-gray-100 pt-4">
                  <div className="flex justify-between text-lg">
                    <span className="font-bold text-gray-900">Total Paid</span>
                    <span className="font-bold text-dairy-green text-xl">{formatCurrency(order.totalAmount)}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <a
                  href={trackingWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-xl font-semibold text-center block transition-all flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
                >
                  <Phone className="w-5 h-5" />
                  <span>Track on WhatsApp</span>
                </a>

                <button
                  onClick={() => {
                    const message = `Order Confirmation - ${order.orderNumber}\n\nHi ${order.customerName},\n\nYour order has been placed successfully!\n\nOrder: ${order.orderNumber}\nTotal: ${formatCurrency(order.totalAmount)}\nStatus: ${order.orderStatus}\nDelivery: ${order.deliveryAreaName}\n\nThank you for ordering from Pavan Milk Dairy Products!`
                    window.open(getWhatsAppUrl(message), '_blank')
                  }}
                  className="w-full border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white py-3 px-6 rounded-xl font-semibold text-center block transition-all flex items-center justify-center space-x-2"
                >
                  <Share2 className="w-5 h-5" />
                  <span>Share Order Details</span>
                </button>

                <button
                  className="w-full border-2 border-gray-200 text-gray-700 hover:bg-gray-50 py-3 px-6 rounded-xl font-semibold text-center block transition-all flex items-center justify-center space-x-2"
                >
                  <Download className="w-5 h-5" />
                  <span>Download Invoice</span>
                </button>
              </div>

              {/* Support */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <p className="text-sm text-gray-600 mb-3">Need help with your order?</p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-dairy-green hover:bg-dairy-green/90 text-white py-3 px-6 rounded-xl font-semibold text-center block transition-all flex items-center justify-center space-x-2"
                >
                  <Phone className="w-5 h-5" />
                  <span>Contact Support</span>
                </a>
              </div>
            </div>

            {/* What's Next */}
            <div className="mt-6 bg-dairy-green/5 rounded-2xl p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-dairy-green" />
                <span>What happens next?</span>
              </h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-dairy-green rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-bold">1</span>
                  </div>
                  <span>Our team will confirm your order via WhatsApp/call within 30 minutes</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-dairy-green rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-bold">2</span>
                  </div>
                  <span>Your fresh dairy products will be prepared for morning delivery</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-dairy-green rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-bold">3</span>
                  </div>
                  <span>Delivery between 5:00 AM - 8:00 AM at your doorstep</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-dairy-green rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-bold">4</span>
                  </div>
                  <span>Pay on delivery (COD) or via the payment link sent to you</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Continue Shopping */}
        <div className="mt-12 text-center">
          <Link href="/products" className="btn-secondary inline-flex items-center space-x-2">
            <span>Continue Shopping</span>
          </Link>
        </div>
      </div>
    </div>
  )
}