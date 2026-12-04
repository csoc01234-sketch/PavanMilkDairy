import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const [
      totalOrders,
      todayOrders,
      totalRevenue,
      pendingOrders,
      completedOrders,
      totalProducts,
      totalCustomers,
      lowStockProducts,
    ] = await Promise.all([
      prisma.order.count(),
      prisma.order.count({
        where: {
          createdAt: {
            gte: new Date(new Date().setHours(0, 0, 0, 0))
          }
        }
      }),
      prisma.order.aggregate({
        where: { paymentStatus: 'COMPLETED' },
        _sum: { totalAmount: true }
      }),
      prisma.order.count({
        where: { orderStatus: 'PENDING' }
      }),
      prisma.order.count({
        where: { orderStatus: 'DELIVERED' }
      }),
      prisma.product.count({
        where: { isAvailable: true }
      }),
      prisma.customer.count(),
      prisma.product.count({
        where: {
          isAvailable: true,
          stockQuantity: { lt: 10 }
        }
      }),
    ])

    return NextResponse.json({
      totalOrders,
      todayOrders,
      totalRevenue: totalRevenue._sum.totalAmount || 0,
      pendingOrders,
      completedOrders,
      totalProducts,
      totalCustomers,
      lowStockProducts,
    })
  } catch (error) {
    console.error('Dashboard stats error:', error)
    return NextResponse.json({
      totalOrders: 0,
      todayOrders: 0,
      totalRevenue: 0,
      pendingOrders: 0,
      completedOrders: 0,
      totalProducts: 0,
      totalCustomers: 0,
      lowStockProducts: 0,
    })
  }
}