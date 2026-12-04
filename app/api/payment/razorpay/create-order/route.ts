import { NextResponse } from 'next/server'

// Razorpay payment integration
// Configure RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in environment variables

interface RazorpayOrderRequest {
  amount: number // in paise (INR)
  currency: string
  receipt: string
  notes?: Record<string, string>
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as RazorpayOrderRequest
    const { amount, currency = 'INR', receipt, notes } = body

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: 'Invalid amount' }, { status: 400 })
    }

    // Check if Razorpay credentials are configured
    const keyId = process.env.RAZORPAY_KEY_ID
    const keySecret = process.env.RAZORPAY_KEY_SECRET

    if (!keyId || !keySecret) {
      return NextResponse.json({
        error: 'Payment gateway not configured',
        message: 'Razorpay credentials not found. Please configure RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in environment variables.',
        // Return a mock order for development
        mockOrder: {
          id: `order_mock_${Date.now()}`,
          amount,
          currency,
          receipt,
          status: 'created',
        }
      }, { status: 503 })
    }

    // Create Razorpay order
    // In production, use the Razorpay Node.js SDK:
    // const Razorpay = require('razorpay')
    // const instance = new Razorpay({ key_id: keyId, key_secret: keySecret })
    // const order = await instance.orders.create({ amount, currency, receipt, notes })

    // For now, return mock order structure
    const mockOrder = {
      id: `order_${Date.now()}`,
      entity: 'order',
      amount,
      amount_paid: 0,
      amount_due: amount,
      currency,
      receipt,
      status: 'created',
      attempts: 0,
      notes: notes || {},
      created_at: Math.floor(Date.now() / 1000),
    }

    return NextResponse.json({
      success: true,
      order: mockOrder,
      keyId, // Send keyId to frontend for Razorpay checkout
      note: 'Using mock order. Replace with actual Razorpay SDK call in production.'
    })
  } catch (error) {
    console.error('Razorpay order creation error:', error)
    return NextResponse.json({ error: 'Failed to create payment order' }, { status: 500 })
  }
}