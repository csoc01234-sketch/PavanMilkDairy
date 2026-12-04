import { NextResponse } from 'next/server'

const mockProducts: Record<string, any> = {
  'amul-taaza-toned-milk': {
    id: 'prod-1',
    name: 'Amul Taaza Toned Milk',
    slug: 'amul-taaza-toned-milk',
    description: 'Fresh and nutritious pasteurized toned milk from Amul. Perfect for everyday consumption. Low fat content makes it ideal for health-conscious families. Rich in calcium and protein for strong bones and muscles.',
    mainImageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=800&auto=format&fit=crop&q=80',
    categoryId: 'cat-1',
    isFeatured: true,
    isAvailable: true,
    stockQuantity: 100,
    hasVariants: true,
    category: { name: 'Branded Milk', slug: 'branded-milk' },
    brand: { name: 'Amul' },
    variants: [
      { id: 'v1', name: '500ml', quantity: '500ml', price: 27 },
      { id: 'v2', name: '1 Litre', quantity: '1L', price: 54 },
    ]
  },
  'amul-gold-full-cream-milk': {
    id: 'prod-2',
    name: 'Amul Gold Full Cream Milk',
    slug: 'amul-gold-full-cream-milk',
    description: 'Rich and creamy full cream milk from Amul. High in fat content, ideal for making sweets, tea, and coffee. The creamy texture makes it perfect for desserts and traditional Indian sweets.',
    mainImageUrl: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=800&auto=format&fit=crop&q=80',
    categoryId: 'cat-1',
    isFeatured: true,
    isAvailable: true,
    stockQuantity: 100,
    hasVariants: true,
    category: { name: 'Branded Milk', slug: 'branded-milk' },
    brand: { name: 'Amul' },
    variants: [
      { id: 'v3', name: '500ml', quantity: '500ml', price: 33 },
      { id: 'v4', name: '1 Litre', quantity: '1L', price: 66 },
    ]
  },
  'pavan-fresh-local-farm-milk': {
    id: 'prod-3',
    name: 'Pavan Fresh Local Farm Milk',
    slug: 'pavan-fresh-local-farm-milk',
    description: '100% pure, unadulterated fresh cow milk directly from our partner local dairy farms. Delivered within hours of milking to ensure maximum freshness and nutrition. No preservatives, no additives - just pure farm fresh milk.',
    mainImageUrl: 'https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?w=800&auto=format&fit=crop&q=80',
    categoryId: 'cat-2',
    isFeatured: true,
    isAvailable: true,
    stockQuantity: 150,
    hasVariants: true,
    category: { name: 'Local Milk', slug: 'local-milk' },
    brand: null,
    variants: [
      { id: 'v5', name: '500ml', quantity: '500ml', price: 35 },
      { id: 'v6', name: '1 Litre', quantity: '1L', price: 65 },
    ]
  },
  'pavan-fresh-local-curd': {
    id: 'prod-4',
    name: 'Pavan Fresh Local Curd (Dahi)',
    slug: 'pavan-fresh-local-curd',
    description: 'Traditionally set creamy curd with thick texture and rich authentic taste. Made fresh daily using traditional methods. Perfect for meals, raitas, lassis, or enjoyed plain with a pinch of salt.',
    mainImageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&auto=format&fit=crop&q=80',
    categoryId: 'cat-3',
    isFeatured: true,
    isAvailable: true,
    stockQuantity: 80,
    hasVariants: true,
    category: { name: 'Local Curd', slug: 'local-curd' },
    brand: null,
    variants: [
      { id: 'v7', name: '₹10 Pack', quantity: '100g', price: 10 },
      { id: 'v8', name: '₹20 Pack', quantity: '200g', price: 20 },
      { id: 'v9', name: '500ml Container', quantity: '500g', price: 45 },
      { id: 'v10', name: '1 Litre Container', quantity: '1kg', price: 85 },
    ]
  },
  'pavan-premium-pure-cow-ghee': {
    id: 'prod-5',
    name: 'Pavan Premium Pure Cow Ghee',
    slug: 'pavan-premium-pure-cow-ghee',
    description: 'Golden, aromatic, granular pure cow ghee made using traditional Bilona method. Rich in essential fatty acids and vitamins. Perfect for cooking, religious purposes, and daily consumption. The authentic taste of traditional Indian ghee.',
    mainImageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&auto=format&fit=crop&q=80',
    categoryId: 'cat-4',
    isFeatured: true,
    isAvailable: true,
    stockQuantity: 50,
    hasVariants: true,
    category: { name: 'Fresh Ghee', slug: 'fresh-ghee' },
    brand: null,
    variants: [
      { id: 'v11', name: '350g Jar', quantity: '350g', price: 320 },
      { id: 'v12', name: '500g Jar', quantity: '500g', price: 450 },
    ]
  },
  'mother-dairy-live-lite-milk': {
    id: 'prod-6',
    name: 'Mother Dairy Live Lite Milk',
    slug: 'mother-dairy-live-lite-milk',
    description: 'Double toned low fat milk from Mother Dairy. Perfect for diet conscious individuals and those watching their calorie intake. Fortified with vitamins A and D for added nutrition.',
    mainImageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=800&auto=format&fit=crop&q=80',
    categoryId: 'cat-1',
    isFeatured: false,
    isAvailable: true,
    stockQuantity: 60,
    hasVariants: true,
    category: { name: 'Branded Milk', slug: 'branded-milk' },
    brand: { name: 'Mother Dairy' },
    variants: [
      { id: 'v13', name: '500ml', quantity: '500ml', price: 26 },
      { id: 'v14', name: '1 Litre', quantity: '1L', price: 52 },
    ]
  }
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params

  try {
    const { prisma } = await import('@/lib/db')
    const product = await prisma.product.findUnique({
      where: { slug },
      include: {
        category: true,
        brand: true,
        variants: true
      }
    })

    if (product) {
      return NextResponse.json(product)
    }
  } catch (error) {
    console.log('DB not connected, using mock data')
  }

  const product = mockProducts[slug]
  if (!product) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 })
  }

  return NextResponse.json(product)
}