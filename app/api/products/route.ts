import { NextResponse } from 'next/server'

// Sample products for development fallback
const mockProducts = [
  {
    id: 'prod-1',
    name: 'Amul Taaza Toned Milk',
    slug: 'amul-taaza-toned-milk',
    description: 'Fresh and nutritious pasteurized toned milk from Amul. Perfect for everyday consumption.',
    mainImageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&auto=format&fit=crop&q=60',
    categoryId: 'cat-1',
    isFeatured: true,
    isAvailable: true,
    stockQuantity: 100,
    hasVariants: true,
    category: { name: 'Branded Milk' },
    brand: { name: 'Amul' },
    variants: [
      { id: 'v1', name: '500ml', quantity: '500ml', price: 27 },
      { id: 'v2', name: '1 Litre', quantity: '1L', price: 54 },
    ]
  },
  {
    id: 'prod-2',
    name: 'Amul Gold Full Cream Milk',
    slug: 'amul-gold-full-cream-milk',
    description: 'Rich and creamy full cream milk. High in fat content, ideal for making sweets and tea.',
    mainImageUrl: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500&auto=format&fit=crop&q=60',
    categoryId: 'cat-1',
    isFeatured: true,
    isAvailable: true,
    stockQuantity: 100,
    hasVariants: true,
    category: { name: 'Branded Milk' },
    brand: { name: 'Amul' },
    variants: [
      { id: 'v3', name: '500ml', quantity: '500ml', price: 33 },
      { id: 'v4', name: '1 Litre', quantity: '1L', price: 66 },
    ]
  },
  {
    id: 'prod-3',
    name: 'Pavan Fresh Local Farm Milk',
    slug: 'pavan-fresh-local-farm-milk',
    description: '100% pure, unadulterated fresh cow milk directly from our partner local dairy farms.',
    mainImageUrl: 'https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?w=500&auto=format&fit=crop&q=60',
    categoryId: 'cat-2',
    isFeatured: true,
    isAvailable: true,
    stockQuantity: 150,
    hasVariants: true,
    category: { name: 'Local Milk' },
    brand: null,
    variants: [
      { id: 'v5', name: '500ml', quantity: '500ml', price: 35 },
      { id: 'v6', name: '1 Litre', quantity: '1L', price: 65 },
    ]
  },
  {
    id: 'prod-4',
    name: 'Pavan Fresh Local Curd (Dahi)',
    slug: 'pavan-fresh-local-curd',
    description: 'Traditionally set creamy curd with thick texture and rich authentic taste.',
    mainImageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&auto=format&fit=crop&q=60',
    categoryId: 'cat-3',
    isFeatured: true,
    isAvailable: true,
    stockQuantity: 80,
    hasVariants: true,
    category: { name: 'Local Curd' },
    brand: null,
    variants: [
      { id: 'v7', name: '₹10 Pack', quantity: '100g', price: 10 },
      { id: 'v8', name: '₹20 Pack', quantity: '200g', price: 20 },
      { id: 'v9', name: '500ml Container', quantity: '500g', price: 45 },
      { id: 'v10', name: '1 Litre Container', quantity: '1kg', price: 85 },
    ]
  },
  {
    id: 'prod-5',
    name: 'Pavan Premium Pure Cow Ghee',
    slug: 'pavan-premium-pure-cow-ghee',
    description: 'Golden, aromatic, granular pure cow ghee made using traditional Bilona method.',
    mainImageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&auto=format&fit=crop&q=60',
    categoryId: 'cat-4',
    isFeatured: true,
    isAvailable: true,
    stockQuantity: 50,
    hasVariants: true,
    category: { name: 'Fresh Ghee' },
    brand: null,
    variants: [
      { id: 'v11', name: '350g Jar', quantity: '350g', price: 320 },
      { id: 'v12', name: '500g Jar', quantity: '500g', price: 450 },
    ]
  },
  {
    id: 'prod-6',
    name: 'Mother Dairy Live Lite Milk',
    slug: 'mother-dairy-live-lite-milk',
    description: 'Double toned low fat milk from Mother Dairy. Perfect for diet conscious individuals.',
    mainImageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&auto=format&fit=crop&q=60',
    categoryId: 'cat-1',
    isFeatured: false,
    isAvailable: true,
    stockQuantity: 60,
    hasVariants: true,
    category: { name: 'Branded Milk' },
    brand: { name: 'Mother Dairy' },
    variants: [
      { id: 'v13', name: '500ml', quantity: '500ml', price: 26 },
      { id: 'v14', name: '1 Litre', quantity: '1L', price: 52 },
    ]
  }
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const brand = searchParams.get('brand')
  const featured = searchParams.get('featured')

  try {
    // Dynamically attempt Prisma, fallback to mock if DB not yet connected
    const { prisma } = await import('@/lib/db')

    let whereClause: any = { isAvailable: true }
    if (category) whereClause.category = { slug: category }
    if (brand) whereClause.brand = { name: brand }
    if (featured === 'true') whereClause.isFeatured = true

    const dbProducts = await prisma.product.findMany({
      where: whereClause,
      include: {
        category: true,
        brand: true,
        variants: true
      }
    })

    if (dbProducts && dbProducts.length > 0) {
      return NextResponse.json(dbProducts)
    }
  } catch (error) {
    // Database connection fallback
    console.log('Using fallback mock products data')
  }

  // Filter mock products
  let filtered = [...mockProducts]
  if (category) {
    filtered = filtered.filter(p => p.category.name.toLowerCase().replace(/\s+/g, '-') === category.toLowerCase())
  }
  if (brand) {
    filtered = filtered.filter(p => p.brand?.name.toLowerCase() === brand.toLowerCase())
  }
  if (featured === 'true') {
    filtered = filtered.filter(p => p.isFeatured)
  }

  return NextResponse.json(filtered)
}