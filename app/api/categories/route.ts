import { NextResponse } from 'next/server'

const mockCategories = [
  { id: 'cat-1', name: 'Branded Milk', slug: 'branded-milk', imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300', productCount: 12 },
  { id: 'cat-2', name: 'Local Milk', slug: 'local-milk', imageUrl: 'https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?w=300', productCount: 8 },
  { id: 'cat-3', name: 'Local Curd', slug: 'local-curd', imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300', productCount: 6 },
  { id: 'cat-4', name: 'Fresh Ghee', slug: 'fresh-ghee', imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300', productCount: 4 },
]

export async function GET() {
  try {
    const { prisma } = await import('@/lib/db')
    const categories = await prisma.category.findMany({
      include: {
        _count: {
          select: { products: true }
        }
      }
    })
    return NextResponse.json(categories.map(c => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      imageUrl: c.imageUrl,
      productCount: c._count.products
    })))
  } catch (error) {
    return NextResponse.json(mockCategories)
  }
}