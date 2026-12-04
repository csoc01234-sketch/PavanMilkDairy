'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  Truck,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Package,
  MoreVertical,
  Eye,
  Edit,
  Download,
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

interface Order {
  id: string
  orderNumber: string
  customerName: string
  customerPhone: string
  deliveryAddress: string
  deliveryAreaName: string
  orderStatus: string
  paymentMethod: string
  paymentStatus: string
  subtotal: number
  deliveryCharge: number
  totalAmount: number
  createdAt: string
  items: OrderItem[]
}

interface OrderItem {
  productName: string
  quantity: number
  productPrice: number
}

const statusOptions = [
  { value: '', label: 'All Status' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'CONFIRMED', label: 'Confirmed' },
  { value: 'PREPARING', label: 'Preparing' },
  { value: 'OUT_FOR_DELIVERY', label: 'Out for Delivery' },
  { value: 'DELIVERED', label: 'Delivered' },
  { value: 'CANCELLED', label: 'Cancelled' },
]

const paymentStatusOptions = [
  { value: '', label: 'All Payment Status' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'COMPLETED', label: 'Completed' },
  { value: 'FAILED', label: 'Failed' },
  { value: 'REFUNDED', label: 'Refunded' },
]

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [paymentStatusFilter, setPaymentStatusFilter] = useState('')
  const [dateFilter, setDateFilter] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  useEffect(() => {
    fetchOrders()
  }, [statusFilter, paymentStatusFilter, dateFilter])

  const fetchOrders = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (searchQuery) params.set('search', searchQuery)
      if (statusFilter) params.set('status', statusFilter)
      if (paymentStatusFilter) params.set('paymentStatus', paymentStatusFilter)
      if (dateFilter) params.set('date', dateFilter)
      params.set('limit', '50')

      const res = await fetch(`/api/admin/orders?${params.toString()}`)
      const data = await res.json()
      setOrders(data)
    } catch (error) {
      console.error('Failed to fetch orders:', error)
      // Mock data
      setOrders([
        { id: '1', orderNumber: 'PMD-2026-0001', customerName: 'Priya Sharma', customerPhone: '9876543210', deliveryAddress: 'A-402, Sunshine Apartments', deliveryAreaName: 'Central Area', orderStatus: 'PENDING', paymentMethod: 'COD', paymentStatus: 'PENDING', subtotal: 280, deliveryCharge: 50, totalAmount: 330, createdAt: new Date().toISOString(), items: [{ productName: 'Local Milk 1L', quantity: 2, productPrice: 80 }, { productName: 'Local Curd 500g', quantity: 1, productPrice: 45 }] },
        { id: '2', orderNumber: 'PMD-2026-0002', customerName: 'Rajesh Patil', customerPhone: '9876543211', deliveryAddress: 'B-101, Green Valley', deliveryAreaName: 'East Area', orderStatus: 'CONFIRMED', paymentMethod: 'COD', paymentStatus: 'PENDING', subtotal: 450, deliveryCharge: 50, totalAmount: 500, createdAt: new Date().toISOString(), items: [{ productName: 'Fresh Ghee 500g', quantity: 1, productPrice: 450 }] },
        { id: '3', orderNumber: 'PMD-2026-0003', customerName: 'Anita Deshmukh', customerPhone: '9876543212', deliveryAddress: 'C-203, Rose Gardens', deliveryAreaName: 'West Area', orderStatus: 'OUT_FOR_DELIVERY', paymentMethod: 'UPI', paymentStatus: 'COMPLETED', subtotal: 165, deliveryCharge: 0, totalAmount: 165, createdAt: new Date().toISOString(), items: [{ productName: 'Local Curd 1kg', quantity: 2, productPrice: 80 }] },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    setUpdatingId(orderId)
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderStatus: newStatus })
      })
      if (!res.ok) throw new Error('Failed to update')
      toast.success('Order status updated')
      fetchOrders()
    } catch (error) {
      toast.error('Failed to update order')
    } finally {
      setUpdatingId(null)
    }
  }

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
      case 'PENDING': return <Clock className="w-3.5 h-3.5" />
      case 'CONFIRMED': return <CheckCircle className="w-3.5 h-3.5" />
      case 'PREPARING': return <Package className="w-3.5 h-3.5" />
      case 'OUT_FOR_DELIVERY': return <Truck className="w-3.5 h-3.5" />
      case 'DELIVERED': return <CheckCircle className="w-3.5 h-3.5" />
      case 'CANCELLED': return <XCircle className="w-3.5 h-3.5" />
      default: return <AlertCircle className="w-3.5 h-3.5" />
    }
  }

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-green-100 text-green-800'
      case 'PENDING': return 'bg-yellow-100 text-yellow-800'
      case 'FAILED': return 'bg-red-100 text-red-800'
      case 'REFUNDED': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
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

  const toast = {
    success: (msg: string) => console.log('Success:', msg),
    error: (msg: string) => console.log('Error:', msg)
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Orders</h1>
          <p className="text-gray-500 mt-1">Manage customer orders and delivery status</p>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-sm text-gray-500 hidden sm:block">
            {orders.length} orders
          </span>
          <button className="btn-secondary text-sm" onClick={fetchOrders}>
            Refresh
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className={`bg-white rounded-2xl shadow-soft p-6 border border-gray-100 ${showFilters ? 'block' : 'hidden lg:block'}`}>
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search order #, customer name, phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="lg:w-40 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent bg-white"
          >
            {statusOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>

          <select
            value={paymentStatusFilter}
            onChange={(e) => setPaymentStatusFilter(e.target.value)}
            className="lg:w-40 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent bg-white"
          >
            {paymentStatusOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>

          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="lg:w-40 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-dairy-green focus:border-transparent bg-white"
          />

          {(searchQuery || statusFilter || paymentStatusFilter || dateFilter) && (
            <button
              onClick={() => { setSearchQuery(''); setStatusFilter(''); setPaymentStatusFilter(''); setDateFilter(''); }}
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

      {/* Orders Table */}
      <div className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="animate-pulse flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-200 rounded-xl" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-1/4" />
                  <div className="h-3 bg-gray-200 rounded w-1/3" />
                </div>
                <div className="w-24 h-8 bg-gray-200 rounded" />
                <div className="w-24 h-8 bg-gray-200 rounded" />
                <div className="w-24 h-8 bg-gray-200 rounded" />
              </div>
            ))}
          </div>
        ) : orders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr className="border-b border-gray-100">
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Order</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Items</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Payment</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Delivery Area</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="font-mono text-sm font-medium text-dairy-green hover:underline"
                      >
                        {order.orderNumber}
                      </Link>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-gray-900">{order.customerName}</p>
                        <p className="text-sm text-gray-500">{order.customerPhone}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {order.items.slice(0, 2).map((item, i) => (
                          <span key={i} className="text-sm text-gray-600 bg-gray-50 px-2 py-1 rounded">
                            {item.productName} × {item.quantity}
                          </span>
                        ))}
                        {order.items.length > 2 && (
                          <span className="text-sm text-gray-500">+{order.items.length - 2} more</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900">
                      {formatCurrency(order.totalAmount)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(order.orderStatus)}`}>
                          {getStatusIcon(order.orderStatus)}
                          <span className="ml-1">{order.orderStatus.replace(/_/g, ' ')}</span>
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getPaymentStatusColor(order.paymentStatus)}`}>
                        {order.paymentStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {order.deliveryAreaName}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Link
                          href={`/admin/orders/${order.id}`}
                          className="p-2 text-gray-500 hover:text-dairy-green hover:bg-gray-100 rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <select
                          value={order.orderStatus}
                          onChange={(e) => handleStatusChange(order.id, e.target.value)}
                          disabled={updatingId === order.id}
                          className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                            updatingId === order.id ? 'opacity-50 cursor-not-allowed' : ''
                          } ${getStatusColor(order.orderStatus).replace('bg-', 'bg-').replace('text-', 'border-')}`}
                        >
                          {statusOptions.filter(o => o.value).map((opt) => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                          ))}
                        </select>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center">
            <Package className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-medium text-gray-900 mb-1">No orders found</h3>
            <p className="text-gray-500">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  )
}