import { NextResponse } from 'next/server'

const mockDeliveryAreas = [
  { id: 'area-1', name: 'Central Area', city: 'Pune', state: 'Maharashtra', deliveryCharge: 50, minimumOrder: 500, isAvailable: true },
  { id: 'area-2', name: 'East Area', city: 'Pune', state: 'Maharashtra', deliveryCharge: 50, minimumOrder: 500, isAvailable: true },
  { id: 'area-3', name: 'West Area', city: 'Pune', state: 'Maharashtra', deliveryCharge: 50, minimumOrder: 500, isAvailable: true },
  { id: 'area-4', name: 'North Area', city: 'Pune', state: 'Maharashtra', deliveryCharge: 70, minimumOrder: 500, isAvailable: true },
  { id: 'area-5', name: 'South Area', city: 'Pune', state: 'Maharashtra', deliveryCharge: 70, minimumOrder: 500, isAvailable: true },
]

export async function GET() {
  try {
    const { prisma } = await import('@/lib/db')
    const areas = await prisma.deliveryArea.findMany({
      orderBy: { name: 'asc' }
    })
    return NextResponse.json(areas)
  } catch (error) {
    return NextResponse.json(mockDeliveryAreas)
  }
}