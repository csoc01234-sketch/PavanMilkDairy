import { MetadataRoute } from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]

  // Try to fetch dynamic product pages
  let productPages: MetadataRoute.Sitemap = []
  try {
    const { prisma } = await import('@/lib/db')
    const products = await prisma.product.findMany({
      where: { isAvailable: true },
      select: { slug: true, updatedAt: true },
    })

    productPages = products.map((product): MetadataRoute.Sitemap[0] => ({
      url: `${baseUrl}/product/${product.slug}`,
      lastModified: product.updatedAt,
      changeFrequency: 'weekly',
      priority: 0.8,
    }))
  } catch (error) {
    console.log('Could not fetch products for sitemap:', error)
  }

  // Try to fetch categories
  let categoryPages: MetadataRoute.Sitemap = []
  try {
    const { prisma } = await import('@/lib/db')
    const categories = await prisma.category.findMany({
      select: { slug: true, updatedAt: true },
    })

    categoryPages = categories.map((category): MetadataRoute.Sitemap[0] => ({
      url: `${baseUrl}/products?category=${category.slug}`,
      lastModified: category.updatedAt,
      changeFrequency: 'weekly',
      priority: 0.6,
    }))
  } catch (error) {
    console.log('Could not fetch categories for sitemap:', error)
  }

  return [...staticPages, ...productPages, ...categoryPages]
}