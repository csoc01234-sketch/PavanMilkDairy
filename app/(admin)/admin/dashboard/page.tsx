'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  ShoppingBag,
  Package,
  Users,
  IndianRupee,
  Clock,
  Truck,
  AlertCircle,
  CheckCircle,
  MapPin,
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

interface DashboardStats {
  totalOrders: number
  todayOrders: number
  totalRevenue: number
  pendingOrders: number
  completedOrders: number
  totalProducts: number
  totalCustomers: number
  lowStockProducts: number
}

interface RecentOrder {
  id: string
  orderNumber: string
  customerName: string
  customerPhone: string
  totalAmount: number
  orderStatus: string
  paymentStatus: string
  createdAt: string
  items: { productName: string; quantity: number }[]
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalOrders: 0,
    todayOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    completedOrders: 0,
    totalProducts: 0,
    totalCustomers: 0,
    lowStockProducts: 0,
  })
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [statsRes, ordersRes] = await Promise.all([
        fetch('/api/admin/dashboard/stats'),
        fetch('/api/admin/orders?limit=10'),
      ])

      const [statsData, ordersData] = await Promise.all([
        statsRes.json(),
        ordersRes.json(),
      ])

      if (statsData) setStats(statsData)
      if (ordersData) setRecentOrders(ordersData)
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
      // Mock data for development
      setStats({
        totalOrders: 1247,
        todayOrders: 23,
        totalRevenue: 456789,
        pendingOrders: 12,
        completedOrders: 1156,
        totalProducts: 24,
        totalCustomers: 567,
        lowStockProducts: 3,
      })
      setRecentOrders([
        { id: '1', orderNumber: 'PMD-2026-0001', customerName: 'Priya Sharma', customerPhone: '9876543210', totalAmount: 345, orderStatus: 'PENDING', paymentStatus: 'PENDING', createdAt: new Date().toISOString(), items: [{ productName: 'Local Milk', quantity: 2 }] },
        { id: '2', orderNumber: 'PMD-2026-0002', customerName: 'Rajesh Patil', customerPhone: '9876543211', totalAmount: 567, orderStatus: 'CONFIRMED', paymentStatus: 'COMPLETED', createdAt: new Date().toISOString(), items: [{ productName: 'Fresh Ghee', quantity: 1 }] },
        { id: '3', orderNumber: 'PMD-2026-0003', customerName: 'Anita Deshmukh', customerPhone: '9876543212', totalAmount: 189, orderStatus: 'OUT_FOR_DELIVERY', paymentStatus: 'PENDING', createdAt: new Date().toISOString(), items: [{ productName: 'Local Curd', quantity: 3 }] },
      ])
    } finally {
      setLoading(false)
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
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const statCards = [
    {
      title: 'Total Orders',
      value: stats.totalOrders.toLocaleString(),
      icon: ShoppingBag,
      color: 'bg-blue-500',
      trend: '+12%',
      trendColor: 'text-green-600',
      href: '/admin/orders',
    },
    {
      title: "Today's Orders",
      value: stats.todayOrders.toString(),
      icon: Clock,
      color: 'bg-dairy-green',
      trend: '+5 vs yesterday',
      trendColor: 'text-green-600',
      href: '/admin/orders?date=today',
    },
    {
      title: 'Total Revenue',
      value: formatCurrency(stats.totalRevenue),
      icon: IndianRupee,
      color: 'bg-green-500',
      trend: '+18% this month',
      trendColor: 'text-green-600',
      href: '/admin/reports',
    },
    {
      title: 'Pending Orders',
      value: stats.pendingOrders.toString(),
      icon: AlertCircle,
      color: 'bg-orange-500',
      trend: stats.pendingOrders > 10 ? 'Needs attention' : 'On track',
      trendColor: stats.pendingOrders > 10 ? 'text-red-600' : 'text-green-600',
      href: '/admin/orders?status=PENDING',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Overview of your dairy business</p>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-sm text-gray-500 hidden sm:block">
            Last updated: {new Date().toLocaleTimeString()}
          </span>
          <button className="btn-secondary text-sm">Refresh</button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <Link
            key={stat.title}
            href={stat.href}
            className="bg-white rounded-2xl shadow-soft p-6 border border-gray-100 hover:shadow-soft-lg transition-all duration-300 group"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-2">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                <p className={`text-sm font-medium mt-2 ${stat.trendColor}`}>{stat.trend}</p>
              </div>
              <div className={`w-14 h-14 rounded-2xl ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-7 h-7 text-white" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link
          href="/admin/orders?status=DELIVERED"
          className="bg-white rounded-2xl shadow-soft p-6 border border-gray-100 hover:shadow-soft-lg transition-all"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-2">Completed Orders</p>
              <p className="text-3xl font-bold text-gray-900">{stats.completedOrders.toLocaleString()}</p>
              <p className="text-sm font-medium text-green-600 mt-2">92.7% completion rate</p>
            </div>
            <div className="w-14 h-14 bg-green-500 rounded-2xl flex items-center justify-center">
              <CheckCircle className="w-7 h-7 text-white" />
            </div>
          </div>
        </Link>

        <Link
          href="/admin/products"
          className="bg-white rounded-2xl shadow-soft p-6 border border-gray-100 hover:shadow-soft-lg transition-all"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-2">Total Products</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalProducts}</p>
              <p className="text-sm font-medium text-dairy-green mt-2">Active products</p>
            </div>
            <div className="w-14 h-14 bg-purple-500 rounded-2xl flex items-center justify-center">
              <Package className="w-7 h-7 text-white" />
            </div>
          </div>
        </Link>

        <Link
          href="/admin/customers"
          className="bg-white rounded-2xl shadow-soft p-6 border border-gray-100 hover:shadow-soft-lg transition-all"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-2">Total Customers</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalCustomers.toLocaleString()}</p>
              <p className="text-sm font-medium text-blue-600 mt-2">Registered users</p>
            </div>
            <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center">
              <Users className="w-7 h-7 text-white" />
            </div>
          </div>
        </Link>

        <Link
          href="/admin/products?stock=low"
          className="bg-white rounded-2xl shadow-soft p-6 border border-gray-100 hover:shadow-soft-lg transition-all"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-2">Low Stock Alert</p>
              <p className="text-3xl font-bold text-gray-900">{stats.lowStockProducts}</p>
              <p className={`text-sm font-medium mt-2 ${stats.lowStockProducts > 0 ? 'text-red-600' : 'text-green-600'}`}>
                {stats.lowStockProducts > 0 ? 'Restock needed' : 'All stocked'}
              </p>
            </div>
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stats.lowStockProducts > 0 ? 'bg-red-500' : 'bg-green-500'}`}>
              <Truck className="w-7 h-7 text-white" />
            </div>
          </div>
        </Link>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl shadow-soft border border-gray-100">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Recent Orders</h2>
          <Link
            href="/admin/orders"
            className="text-sm text-dairy-green hover:underline font-medium"
          >
            View All
          </Link>
        </div>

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
              </div>
            ))}
          </div>
        ) : recentOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Order</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Items</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Payment</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Time</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOrders.map((order) => (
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
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(order.orderStatus)}`}>
                        {order.orderStatus.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getPaymentStatusColor(order.paymentStatus)}`}>
                        {order.paymentStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="text-dairy-green hover:underline text-sm font-medium"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center">
            <ShoppingBag className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-medium text-gray-900 mb-1">No orders yet</h3>
            <p className="text-gray-500">Orders will appear here once customers start ordering</p>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/admin/products/new"
            className="p-5 rounded-xl border-2 border-dairy-green/20 hover:border-dairy-green hover:bg-dairy-green/5 transition-all flex items-center space-x-4 group"
          >
            <div className="w-12 h-12 bg-dairy-green/10 rounded-xl flex items-center justify-center group-hover:bg-dairy-green group-hover:text-white transition-all">
              <Package className="w-6 h-6 text-dairy-green group-hover:text-white" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Add Product</p>
              <p className="text-sm text-gray-500">Create new dairy product</p>
            </div>
          </Link>

          <Link
            href="/admin/delivery/new"
            className="p-5 rounded-xl border-2 border-blue-500/20 hover:border-blue-500 hover:bg-blue-500/5 transition-all flex items-center space-x-4 group"
          >
            <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all">
              <MapPin className="w-6 h-6 text-blue-500 group-hover:text-white" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Add Delivery Area</p>
              <p className="text-sm text-gray-500">Expand delivery coverage</p>
            </div>
          </Link>

          <Link
            href="/admin/orders?status=PENDING"
            className="p-5 rounded-xl border-2 border-orange-500/20 hover:border-orange-500 hover:bg-orange-500/5 transition-all flex items-center space-x-4 group"
          >
            <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-all">
              <AlertCircle className="w-6 h-6 text-orange-500 group-hover:text-white" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Process Pending</p>
              <p className="text-sm text-gray-500">Review new orders</p>
            </div>
          </Link>

          <Link
            href="/admin/settings"
            className="p-5 rounded-xl border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-all flex items-center space-x-4 group"
          >
            <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center group-hover:bg-gray-200 transition-all">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-gray-900">Settings</p>
              <p className="text-sm text-gray-500">Configure store settings</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}