import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { formatOrderNumber } from '@/lib/auth'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      customerName,
      customerPhone,
      customerEmail,
      deliveryAddress,
      deliveryHouseNumber,
      deliveryStreet,
      deliveryLandmark,
      deliveryAreaId,
      deliveryAreaName,
      specialInstructions,
      paymentMethod,
      items,
      subtotal,
      deliveryCharge,
      totalAmount,
    } = body

    // Validate required fields
    if (!customerName || !customerPhone || !deliveryAddress || !deliveryHouseNumber || !deliveryStreet || !deliveryAreaId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Validate items
    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'No items in order' }, { status: 400 })
    }

    // Create or find customer
    let customer = await prisma.customer.findUnique({
      where: { phone: customerPhone }
    })

    if (!customer) {
      customer = await prisma.customer.create({
        data: {
          name: customerName,
          phone: customerPhone,
          email: customerEmail || null,
          address: deliveryAddress,
          houseNumber: deliveryHouseNumber,
          street: deliveryStreet,
          landmark: deliveryLandmark,
          deliveryAreaId,
          specialInstructions,
        }
      })
    }

    // Generate order number
    const tempOrder = await prisma.order.create({
      data: {
        orderNumber: 'TEMP',
        customerId: customer.id,
        deliveryAreaId,
        customerName,
        customerPhone,
        deliveryAddress,
        deliveryHouseNumber,
        deliveryStreet,
        deliveryLandmark,
        deliveryAreaName,
        specialInstructions,
        orderStatus: 'PENDING',
        paymentMethod,
        paymentStatus: paymentMethod === 'COD' ? 'PENDING' : 'PENDING',
        subtotal,
        deliveryCharge,
        totalAmount,
      }
    })

    const orderNumber = formatOrderNumber(tempOrder.id)

    // Update order with proper order number and create order items
    const order = await prisma.order.update({
      where: { id: tempOrder.id },
      data: { orderNumber },
      include: { items: true }
    })

    // Create order items
    for (const item of items) {
      await prisma.orderItem.create({
        data: {
          orderId: order.id,
          productId: item.productId,
          variantId: item.variantId,
          productName: item.productName,
          productPrice: item.productPrice,
          quantity: item.quantity,
          totalPrice: item.productPrice * item.quantity,
        }
      })
    }

    // Create payment record
    await prisma.payment.create({
      data: {
        orderId: order.id,
        paymentMethod,
        paymentStatus: paymentMethod === 'COD' ? 'PENDING' : 'PENDING',
        amount: totalAmount,
      }
    })

    // Return success with order details
    return NextResponse.json({
      success: true,
      order: {
        id: order.id,
        orderNumber: order.orderNumber,
        totalAmount: order.totalAmount,
        orderStatus: order.orderStatus,
        paymentStatus: order.paymentStatus,
      }
    })
  } catch (error: any) {
    console.error('Order creation error:', error)
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const orderId = searchParams.get('orderId')
    const orderNumber = searchParams.get('orderNumber')
    const phone = searchParams.get('phone')

    let orders

    if (orderId) {
      const order = await prisma.order.findUnique({
        where: { id: orderId },
        include: {
          items: {
            include: {
              product: true,
              variant: true
            }
          },
          payment: true,
          deliveryArea: true,
        }
      })
      if (!order) {
        return NextResponse.json({ error: 'Order not found' }, { status: 404 })
      }
      return NextResponse.json(order)
    }

    if (orderNumber) {
      const order = await prisma.order.findUnique({
        where: { orderNumber },
        include: {
          items: {
            include: {
              product: true,
              variant: true
            }
          },
          payment: true,
          deliveryArea: true,
        }
      })
      if (!order) {
        return NextResponse.json({ error: 'Order not found' }, { status: 404 })
      }
      return NextResponse.json(order)
    }

    if (phone) {
      orders = await prisma.order.findMany({
        where: { customerPhone: phone },
        include: {
          items: true,
          payment: true,
        },
        orderBy: { createdAt: 'desc' }
      })
      return NextResponse.json(orders)
    }

    // Admin: get all orders
    orders = await prisma.order.findMany({
      include: {
        items: true,
        payment: true,
      },
      orderBy: { createdAt: 'desc' },
      take: 50
    })
    return NextResponse.json(orders)
  } catch (error) {
    console.error('Fetch orders error:', error)
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 })
  }
}