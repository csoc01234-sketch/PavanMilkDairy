import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()

    const area = await prisma.deliveryArea.update({
      where: { id },
      data: {
        name: body.name,
        city: body.city,
        state: body.state,
        deliveryCharge: body.deliveryCharge,
        minimumOrder: body.minimumOrder,
        isAvailable: body.isAvailable,
      }
    })

    return NextResponse.json(area)
  } catch (error: any) {
    console.error('Update delivery area error:', error)
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Area not found' }, { status: 404 })
    }
    if (error.code === 'P2002') {
      return NextResponse.json({ error: 'Area with this name already exists' }, { status: 400 })
    }
    return NextResponse.json({ error: 'Failed to update delivery area' }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    await prisma.deliveryArea.delete({
      where: { id }
    })

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Delete delivery area error:', error)
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Area not found' }, { status: 404 })
    }
    return NextResponse.json({ error: 'Failed to delete delivery area' }, { status: 500 })
  }
}