import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')
    const category = searchParams.get('category')
    const brand = searchParams.get('brand')
    const stock = searchParams.get('stock')

    const where: any = {}

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { slug: { contains: search, mode: 'insensitive' } },
      ]
    }

    if (category) {
      where.categoryId = category
    }

    if (brand) {
      where.brandId = brand
    }

    if (stock === 'low') {
      where.stockQuantity = { lt: 10, gt: 0 }
      where.isAvailable = true
    } else if (stock === 'out') {
      where.stockQuantity = { lte: 0 }
    } else if (stock === 'in') {
      where.stockQuantity = { gt: 0 }
      where.isAvailable = true
    }

    const products = await prisma.product.findMany({
      where,
      include: {
        category: true,
        brand: true,
        variants: true,
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(products)
  } catch (error) {
    console.error('Fetch products error:', error)
    return NextResponse.json([])
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      name,
      slug,
      description,
      categoryId,
      brandId,
      mainImageUrl,
      isFeatured,
      isAvailable,
      stockQuantity,
      hasVariants,
      variants,
    } = body

    if (!name || !categoryId) {
      return NextResponse.json({ error: 'Name and category are required' }, { status: 400 })
    }

    const productSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

    const product = await prisma.product.create({
      data: {
        name,
        slug: productSlug,
        description,
        categoryId,
        brandId: brandId || null,
        mainImageUrl,
        isFeatured: isFeatured || false,
        isAvailable: isAvailable !== false,
        stockQuantity: stockQuantity || 0,
        hasVariants: hasVariants || false,
        variants: variants && variants.length > 0 ? {
          create: variants.map((v: any) => ({
            name: v.name,
            quantity: v.quantity,
            price: v.price,
            sku: v.sku,
            isAvailable: v.isAvailable !== false,
          }))
        } : undefined,
      },
      include: {
        category: true,
        brand: true,
        variants: true,
      }
    })

    return NextResponse.json(product)
  } catch (error: any) {
    console.error('Create product error:', error)
    if (error.code === 'P2002') {
      return NextResponse.json({ error: 'Product with this name already exists' }, { status: 400 })
    }
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 })
  }
}