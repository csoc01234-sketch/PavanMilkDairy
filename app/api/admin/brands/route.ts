import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const brands = await prisma.brand.findMany({
      orderBy: { name: 'asc' }
    })
    return NextResponse.json(brands)
  } catch (error) {
    console.error('Fetch brands error:', error)
    return NextResponse.json([])
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, logoUrl, description } = body

    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 })
    }

    const brand = await prisma.brand.create({
      data: {
        name,
        logoUrl,
        description,
      }
    })

    return NextResponse.json(brand)
  } catch (error: any) {
    console.error('Create brand error:', error)
    if (error.code === 'P2002') {
      return NextResponse.json({ error: 'Brand with this name already exists' }, { status: 400 })
    }
    return NextResponse.json({ error: 'Failed to create brand' }, { status: 500 })
  }
}