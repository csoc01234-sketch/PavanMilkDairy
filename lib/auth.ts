import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { prisma } from './db'

export interface AdminUser {
  id: string
  email: string
  name?: string | null
  role: string
}

export interface JwtPayload {
  id: string
  email: string
  role: string
}

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(12)
  return bcrypt.hash(password, salt)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

export function generateToken(payload: JwtPayload): string {
  return jwt.sign(payload, process.env.JWT_SECRET!, { expiresIn: '7d' })
}

export function verifyToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload
  } catch (error) {
    return null
  }
}

export async function getAdminById(id: string): Promise<AdminUser | null> {
  const admin = await prisma.admin.findUnique({
    where: { id }
  })

  if (!admin) return null

  return {
    id: admin.id,
    email: admin.email,
    name: admin.name,
    role: admin.role
  }
}

export async function getAdminByEmail(email: string): Promise<AdminUser | null> {
  const admin = await prisma.admin.findUnique({
    where: { email }
  })

  if (!admin) return null

  return {
    id: admin.id,
    email: admin.email,
    name: admin.name,
    role: admin.role
  }
}

export async function createAdmin(email: string, password: string, name?: string): Promise<AdminUser> {
  const hashedPassword = await hashPassword(password)

  const admin = await prisma.admin.create({
    data: {
      email,
      password: hashedPassword,
      name
    }
  })

  return {
    id: admin.id,
    email: admin.email,
    name: admin.name,
    role: admin.role
  }
}

export function formatOrderNumber(id: string): string {
  const year = new Date().getFullYear()
  const seq = id.slice(-4) || '0000'
  return `PMD-${year}-${seq}`
}