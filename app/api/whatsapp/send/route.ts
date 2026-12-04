import { NextResponse } from 'next/server'

// WhatsApp Business API integration
// This is a placeholder for the actual WhatsApp Business API implementation
// When WhatsApp Business API credentials are available, replace this with actual API calls

interface WhatsAppMessage {
  to: string
  message: string
  templateName?: string
  templateParams?: string[]
}

export async function POST(request: Request) {
  try {
    const { to, message, templateName, templateParams } = await request.json() as WhatsAppMessage

    if (!to || (!message && !templateName)) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Format phone number for WhatsApp (ensure it starts with country code)
    const formattedPhone = to.replace(/[^0-9]/g, '')
    const whatsappNumber = formattedPhone.startsWith('91') ? formattedPhone : `91${formattedPhone}`

    // For now, return a click-to-chat URL as fallback
    // When WhatsApp Business API is configured, make actual API call here
    const encodedMessage = encodeURIComponent(message || '')
    const clickToChatUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`

    // TODO: Implement actual WhatsApp Business API call
    // Example:
    // const response = await fetch(`https://graph.facebook.com/v18.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${WHATSAPP_ACCESS_TOKEN}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     messaging_product: 'whatsapp',
    //     to: whatsappNumber,
    //     type: 'text',
    //     text: { body: message }
    //   })
    // })

    return NextResponse.json({
      success: true,
      clickToChatUrl,
      message: 'WhatsApp message prepared. Use click-to-chat URL to send.',
      note: 'For automated messages, configure WhatsApp Business API credentials in environment variables.'
    })
  } catch (error) {
    console.error('WhatsApp send error:', error)
    return NextResponse.json({ error: 'Failed to prepare WhatsApp message' }, { status: 500 })
  }
}

// Send order notification via WhatsApp
export async function PUT(request: Request) {
  try {
    const { orderId, orderNumber, customerName, customerPhone, items, totalAmount, deliveryArea, status } = await request.json()

    let message = ''

    switch (status) {
      case 'confirmed':
        message = `Hello ${customerName},\n\nYour order *${orderNumber}* has been confirmed!\n\nItems:\n${items.map((item: any) => `• ${item.productName} × ${item.quantity}`).join('\n')}\n\nTotal: ₹${totalAmount}\nDelivery Area: ${deliveryArea}\n\nWe'll prepare your fresh dairy products for morning delivery.\n\nThank you for choosing Pavan Milk Dairy Products!`
        break
      case 'preparing':
        message = `Hello ${customerName},\n\nYour order *${orderNumber}* is being prepared.\n\nFresh dairy products are being packed for delivery tomorrow morning.\n\nDelivery: ${deliveryArea}\nExpected: 5:00 AM - 8:00 AM\n\n- Pavan Milk Team`
        break
      case 'out_for_delivery':
        message = `Hello ${customerName},\n\nYour order *${orderNumber}* is out for delivery!\n\nOur delivery partner is on the way with your fresh dairy products.\n\nDelivery Area: ${deliveryArea}\nExpected: Within 30 minutes\n\nPlease keep your payment ready (if COD).\n\n- Pavan Milk Team`
        break
      case 'delivered':
        message = `Hello ${customerName},\n\nYour order *${orderNumber}* has been delivered! 🎉\n\nThank you for ordering from Pavan Milk Dairy Products.\n\nWe hope you enjoy your fresh dairy products.\n\nFor your next order, message us on WhatsApp or visit our website.\n\n- Team Pavan Milk`
        break
      default:
        message = `Hello ${customerName},\n\nUpdate on your order *${orderNumber}*: ${status}\n\n- Pavan Milk Team`
    }

    const encodedMessage = encodeURIComponent(message)
    const formattedPhone = customerPhone.replace(/[^0-9]/g, '')
    const whatsappNumber = formattedPhone.startsWith('91') ? formattedPhone : `91${formattedPhone}`
    const clickToChatUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`

    return NextResponse.json({
      success: true,
      clickToChatUrl,
      message
    })
  } catch (error) {
    console.error('WhatsApp notification error:', error)
    return NextResponse.json({ error: 'Failed to prepare notification' }, { status: 500 })
  }
}