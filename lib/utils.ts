export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount)
}

export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function calculateSubtotal(items: { price: number; quantity: number }[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}

export function calculateTax(amount: number, rate: number = 5): number {
  return (amount * rate) / 100
}

export function calculateDeliveryCharge(amount: number, charge: number): number {
  if (amount >= 1000) return 0 // Free delivery above ₹1000
  return charge
}

export function generateWhatsAppMessage(orderData: {
  customerName: string
  products: string
  total: number
  deliveryArea: string
  address: string
}): string {
  return `Hello Pavan Milk Dairy Products,

I would like to place an order.

Products:
${orderData.products}

Customer Name: ${orderData.customerName}
Delivery Area: ${orderData.deliveryArea}
Address: ${orderData.address}

Total: ₹${orderData.total}

Please confirm my order.`
}

export function getWhatsAppUrl(message: string): string {
  const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+918522802935'
  return `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text
  return text.slice(0, length) + '...'
}