import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const areas = await prisma.deliveryArea.findMany({
      orderBy: { name: 'asc' }
    })
    return NextResponse.json(areas)
  } catch (error) {
    console.error('Fetch delivery areas error:', error)
    return NextResponse.json([])
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, city, state, deliveryCharge, minimumOrder, isAvailable } = body

    if (!name) {
      return NextResponse.json({ error: 'Area name is required' }, { status: 400 })
    }

    const area = await prisma.deliveryArea.create({
      data: {
        name,
        city: city || null,
        state: state || null,
        deliveryCharge: deliveryCharge || 0,
        minimumOrder: minimumOrder || 0,
        isAvailable: isAvailable !== false,
      }
    })

    return NextResponse.json(area)
  } catch (error: any) {
    console.error('Create delivery area error:', error)
    if (error.code === 'P2002') {
      return NextResponse.json({ error: 'Area with this name already exists' }, { status: 400 })
    }
    return NextResponse.json({ error: 'Failed to create delivery area' }, { status: 500 })
  }
}