import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { prisma } from '@/lib/db'

// Razorpay payment verification
// This verifies the payment signature from Razorpay callback

interface VerifyPaymentRequest {
  razorpay_order_id: string
  razorpay_payment_id: string
  razorpay_signature: string
  orderId: string // Our internal order ID
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as VerifyPaymentRequest
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = body

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !orderId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Get Razorpay secret from environment
    const keySecret = process.env.RAZORPAY_KEY_SECRET

    if (!keySecret) {
      return NextResponse.json({
        error: 'Payment gateway not configured',
        message: 'Razorpay key secret not found in environment variables.'
      }, { status: 503 })
    }

    // Verify signature
    // Razorpay signature is generated as: HMAC_SHA256(razorpay_order_id + "|" + razorpay_payment_id, key_secret)
    const generatedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex')

    if (generatedSignature !== razorpay_signature) {
      console.error('Payment signature verification failed')
      console.error('Expected:', generatedSignature)
      console.error('Received:', razorpay_signature)

      // Update payment status to failed
      await prisma.payment.updateMany({
        where: { orderId },
        data: { paymentStatus: 'FAILED' }
      })

      await prisma.order.update({
        where: { id: orderId },
        data: { paymentStatus: 'FAILED' }
      })

      return NextResponse.json({ error: 'Invalid payment signature' }, { status: 400 })
    }

    // Signature verified - update payment and order status
    await prisma.payment.updateMany({
      where: { orderId },
      data: {
        paymentStatus: 'COMPLETED',
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
      }
    })

    await prisma.order.update({
      where: { id: orderId },
      data: {
        paymentStatus: 'COMPLETED',
        orderStatus: 'CONFIRMED',
      }
    })

    // Get order details for notification
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        items: true,
        deliveryArea: true,
      }
    })

    return NextResponse.json({
      success: true,
      message: 'Payment verified successfully',
      order: {
        id: order?.id,
        orderNumber: order?.orderNumber,
        totalAmount: order?.totalAmount,
      }
    })
  } catch (error) {
    console.error('Payment verification error:', error)
    return NextResponse.json({ error: 'Failed to verify payment' }, { status: 500 })
  }
}