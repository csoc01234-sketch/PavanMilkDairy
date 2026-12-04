import { NextResponse } from 'next/server'
import { verifyToken, getAdminById } from '@/lib/auth'

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('Authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const decoded = verifyToken(token)

    if (!decoded) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
    }

    const admin = await getAdminById(decoded.id)

    if (!admin) {
      return NextResponse.json({ error: 'Admin not found' }, { status: 401 })
    }

    return NextResponse.json({ user: admin })
  } catch (error) {
    console.error('Token verification error:', error)
    return NextResponse.json({ error: 'Verification failed' }, { status: 500 })
  }
}