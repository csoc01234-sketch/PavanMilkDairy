'use client'

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  Truck,
  Clock,
  CheckCircle,
  AlertCircle,
  Package,
  Phone,
  MapPin,
  User,
  Download,
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { toast } from 'react-hot-toast'

interface Order {
  id: string
  orderNumber: string
  customerName: string
  customerPhone: string
  customerEmail?: string | null
  deliveryAddress: string
  deliveryHouseNumber?: string | null
  deliveryStreet?: string | null
  deliveryLandmark?: string | null
  deliveryAreaName: string
  specialInstructions?: string | null
  orderStatus: string
  paymentMethod: string
  paymentStatus: string
  subtotal: number
  deliveryCharge: number
  discount: number
  tax: number
  totalAmount: number
  createdAt: string
  updatedAt: string
  notes?: string | null
  items: OrderItem[]
  payment?: Payment | null
}

interface OrderItem {
  id: string
  productName: string
  productPrice: number
  quantity: number
  totalPrice: number
  variantName?: string | null
}

interface Payment {
  id: string
  paymentMethod: string
  paymentStatus: string
  amount: number
  razorpayPaymentId?: string | null
  razorpaySignature?: string | null
}

const statusOptions = [
  { value: 'PENDING', label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'CONFIRMED', label: 'Confirmed', color: 'bg-blue-100 text-blue-800' },
  { value: 'PREPARING', label: 'Preparing', color: 'bg-purple-100 text-purple-800' },
  { value: 'OUT_FOR_DELIVERY', label: 'Out for Delivery', color: 'bg-orange-100 text-orange-800' },
  { value: 'DELIVERED', label: 'Delivered', color: 'bg-green-100 text-green-800' },
  { value: 'CANCELLED', label: 'Cancelled', color: 'bg-red-100 text-red-800' },
]

const paymentStatusOptions = [
  { value: 'PENDING', label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'COMPLETED', label: 'Completed', color: 'bg-green-100 text-green-800' },
  { value: 'FAILED', label: 'Failed', color: 'bg-red-100 text-red-800' },
  { value: 'REFUNDED', label: 'Refunded', color: 'bg-gray-100 text-gray-800' },
]

export default function AdminOrderDetailPage() {
  const params = useParams()
  const router = useRouter()
  const orderId = params.id as string

  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    fetchOrder()
  }, [orderId])

  const fetchOrder = async () => {
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`)
      if (!res.ok) throw new Error('Order not found')
      const data = await res.json()
      setOrder(data)
    } catch (error) {
      toast.error('Failed to load order')
      router.push('/admin/orders')
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (newStatus: string) => {
    if (!order) return
    setUpdating(true)
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderStatus: newStatus })
      })
      if (!res.ok) throw new Error('Failed to update')
      toast.success('Order status updated')
      setOrder(prev => prev ? { ...prev, orderStatus: newStatus } : null)
    } catch (error) {
      toast.error('Failed to update order')
    } finally {
      setUpdating(false)
    }
  }

  const handlePaymentStatusChange = async (newStatus: string) => {
    if (!order) return
    setUpdating(true)
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentStatus: newStatus })
      })
      if (!res.ok) throw new Error('Failed to update')
      toast.success('Payment status updated')
      setOrder(prev => prev ? { ...prev, paymentStatus: newStatus } : null)
    } catch (error) {
      toast.error('Failed to update payment status')
    } finally {
      setUpdating(false)
    }
  }

  const getStatusConfig = (status: string) => {
    return statusOptions.find(s => s.value === status) || { label: status, color: 'bg-gray-100 text-gray-800' }
  }

  const getPaymentStatusConfig = (status: string) => {
    return paymentStatusOptions.find(s => s.value === status) || { label: status, color: 'bg-gray-100 text-gray-800' }
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse flex items-center justify-between">
          <div>
            <div className="h-8 bg-gray-200 rounded w-1/4" />
            <div className="h-4 bg-gray-200 rounded w-1/2 mt-2" />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 h-96 bg-gray-100 rounded-2xl" />
          <div className="h-96 bg-gray-100 rounded-2xl" />
        </div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="w-12 h-12 mx-auto mb-4 text-gray-300" />
        <h3 className="text-lg font-medium text-gray-900 mb-1">Order not found</h3>
        <Link href="/admin/orders" className="text-dairy-green hover:underline">Back to Orders</Link>
      </div>
    )
  }

  const statusConfig = getStatusConfig(order.orderStatus)
  const paymentStatusConfig = getPaymentStatusConfig(order.paymentStatus)

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-4">
          <Link href="/admin/orders" className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Order {order.orderNumber}</h1>
            <p className="text-gray-500 mt-1">Placed on {formatDate(order.createdAt)}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium ${statusConfig.color}`}>
            {statusConfig.label}
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Customer & Delivery Info */}
          <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center space-x-2">
              <User className="w-5 h-5 text-dairy-green" />
              <span>Customer & Delivery Details</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">Customer Name</p>
                <p className="font-medium text-gray-900">{order.customerName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Phone</p>
                <p className="font-medium text-gray-900 flex items-center space-x-2">
                  <span>{order.customerPhone}</span>
                  <a href={`https://wa.me/91${order.customerPhone.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-dairy-green hover:underline text-sm">
                    <Phone className="w-4 h-4" />
                  </a>
                </p>
              </div>
              {order.customerEmail && (
                <div>
                  <p className="text-sm text-gray-500 mb-1">Email</p>
                  <p className="font-medium text-gray-900">{order.customerEmail}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-gray-500 mb-1">Delivery Area</p>
                <p className="font-medium text-gray-900 flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-dairy-green" />
                  <span>{order.deliveryAreaName}</span>
                </p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-sm text-gray-500 mb-1">Delivery Address</p>
                <p className="font-medium text-gray-900 whitespace-pre-wrap">
                  {order.deliveryHouseNumber ? `${order.deliveryHouseNumber}, ` : ''}
                  {order.deliveryStreet ? `${order.deliveryStreet}, ` : ''}
                  {order.deliveryAddress}
                  {order.deliveryLandmark ? `\nLandmark: ${order.deliveryLandmark}` : ''}
                </p>
              </div>
              {order.specialInstructions && (
                <div className="sm:col-span-2">
                  <p className="text-sm text-gray-500 mb-1">Special Instructions</p>
                  <p className="font-medium text-gray-900 bg-gray-50 p-3 rounded-lg">{order.specialInstructions}</p>
                </div>
              )}
            </div>
          </div>

          {/* Order Items */}
          <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center space-x-2">
              <Package className="w-5 h-5 text-dairy-green" />
              <span>Order Items ({order.items.length})</span>
            </h2>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                  <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden">
                    <span className="text-2xl font-bold text-dairy-green">{item.productName.charAt(0)}</span>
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

          {/* Order Timeline */}
          <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center space-x-2">
              <Clock className="w-5 h-5 text-dairy-green" />
              <span>Order Timeline</span>
            </h2>
            <div className="relative pl-6 border-l-2 border-gray-200">
              {[
                { status: 'PENDING', label: 'Order Placed', time: order.createdAt, completed: true, icon: Clock },
                { status: 'CONFIRMED', label: 'Order Confirmed', time: order.orderStatus !== 'PENDING' ? order.updatedAt : null, completed: ['CONFIRMED', 'PREPARING', 'OUT_FOR_DELIVERY', 'DELIVERED'].includes(order.orderStatus), icon: CheckCircle },
                { status: 'PREPARING', label: 'Preparing for Delivery', time: null, completed: ['PREPARING', 'OUT_FOR_DELIVERY', 'DELIVERED'].includes(order.orderStatus), icon: Package },
                { status: 'OUT_FOR_DELIVERY', label: 'Out for Delivery', time: null, completed: ['OUT_FOR_DELIVERY', 'DELIVERED'].includes(order.orderStatus), icon: Truck },
                { status: 'DELIVERED', label: 'Delivered', time: order.orderStatus === 'DELIVERED' ? order.updatedAt : null, completed: order.orderStatus === 'DELIVERED', icon: CheckCircle },
              ].map((step, index) => (
                <div key={step.status} className="relative pb-8 last:pb-0">
                  <div className="absolute left-[-30px] top-0 w-5 h-5 rounded-full border-2 flex items-center justify-center bg-white">
                    {step.completed ? (
                      <step.icon className="w-3.5 h-3.5 text-dairy-green" />
                    ) : (
                      <div className="w-2 h-2 bg-gray-300 rounded-full" />
                    )}
                  </div>
                  <div className="ml-4">
                    <p className={`font-medium ${step.completed ? 'text-gray-900' : 'text-gray-500'}`}>{step.label}</p>
                    {step.time && <p className="text-sm text-gray-500 mt-1">{formatDate(step.time)}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          {order.notes && (
            <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Admin Notes</h2>
              <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">{order.notes}</p>
            </div>
          )}
        </div>

        {/* Sidebar - Order Summary & Actions */}
        <div className="space-y-6">
          {/* Order Summary */}
          <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-6 sticky top-28">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Order Summary</h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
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
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="font-bold text-dairy-green text-xl">{formatCurrency(order.totalAmount)}</span>
                </div>
              </div>
            </div>

            {/* Payment Info */}
            <div className="border-t border-gray-100 pt-4 mb-6">
              <h3 className="font-medium text-gray-900 mb-3">Payment Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Method</span>
                  <span className="font-medium text-gray-900 capitalize">{order.paymentMethod.toLowerCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Status</span>
                  <span className={`font-medium ${paymentStatusConfig.color.replace('bg-', 'bg-').replace('text-', 'text-')}`}>
                    {paymentStatusConfig.label}
                  </span>
                </div>
                {order.payment?.razorpayPaymentId && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Transaction ID</span>
                    <span className="font-medium text-gray-900 font-mono text-xs">{order.payment.razorpayPaymentId}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-900 mb-2">Update Order Status</label>
              <select
                value={order.orderStatus}
                onChange={(e) => handleStatusChange(e.target.value)}
                disabled={updating}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent bg-white"
              >
                {statusOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>

              <label className="block text-sm font-medium text-gray-900 mb-2">Update Payment Status</label>
              <select
                value={order.paymentStatus}
                onChange={(e) => handlePaymentStatusChange(e.target.value)}
                disabled={updating}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent bg-white"
              >
                {paymentStatusOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>

              <div className="flex space-x-2 pt-2">
                <button className="flex-1 btn-secondary text-sm">
                  <Phone className="w-4 h-4 mr-1" />
                  WhatsApp
                </button>
                <button className="flex-1 btn-secondary text-sm">
                  <Download className="w-4 h-4 mr-1" />
                  Invoice
                </button>
              </div>
            </div>
          </div>

          {/* Order Meta */}
          <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-6">
            <h3 className="font-medium text-gray-900 mb-4">Order Information</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Order Date</span>
                <span className="font-medium text-gray-900">{formatDate(order.createdAt)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Last Updated</span>
                <span className="font-medium text-gray-900">{formatDate(order.updatedAt)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Items Count</span>
                <span className="font-medium text-gray-900">{order.items.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}