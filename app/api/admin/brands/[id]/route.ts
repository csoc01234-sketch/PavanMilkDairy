import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()

    const brand = await prisma.brand.update({
      where: { id },
      data: {
        name: body.name,
        logoUrl: body.logoUrl,
        description: body.description,
      }
    })

    return NextResponse.json(brand)
  } catch (error: any) {
    console.error('Update brand error:', error)
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Brand not found' }, { status: 404 })
    }
    if (error.code === 'P2002') {
      return NextResponse.json({ error: 'Brand with this name already exists' }, { status: 400 })
    }
    return NextResponse.json({ error: 'Failed to update brand' }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    await prisma.brand.delete({
      where: { id }
    })

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Delete brand error:', error)
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Brand not found' }, { status: 404 })
    }
    return NextResponse.json({ error: 'Failed to delete brand' }, { status: 500 })
  }
}