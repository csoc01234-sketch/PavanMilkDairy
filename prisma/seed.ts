import { prisma } from '../lib/db'
import { hashPassword } from '../lib/auth'

async function main() {
  console.log('Starting seed script...')

  // Create default admin user
  const hashedPassword = await hashPassword('admin123')

  const admin = await prisma.admin.upsert({
    where: { email: 'admin@pavanmilk.com' },
    update: {},
    create: {
      email: 'admin@pavanmilk.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'SUPERADMIN'
    }
  })

  console.log('Admin user created:', admin.email)

  // Create categories
  const categories = await prisma.category.createMany({
    data: [
      { name: 'Branded Milk', slug: 'branded-milk', description: 'Premium branded milk brands' },
      { name: 'Local Milk', slug: 'local-milk', description: 'Fresh local milk' },
      { name: 'Local Curd', slug: 'local-curd', description: 'Fresh homemade curd' },
      { name: 'Fresh Ghee', slug: 'fresh-ghee', description: 'Pure grass-fed ghee' },
    ],
    skipDuplicates: true
  })

  console.log('Categories created')

  // Create brands
  const brands = await prisma.brand.createMany({
    data: [
      { name: 'Amul', description: 'Trusted Indian dairy brand' },
      { name: 'Mother Dairy', description: 'Quality dairy products' },
      { name: 'Nandini', description: 'Farm fresh dairy' },
    ],
    skipDuplicates: true
  })

  console.log('Brands created')

  // Create initial products
  const brandedMilkCategory = await prisma.category.findUnique({ where: { slug: 'branded-milk' } })
  const localMilkCategory = await prisma.category.findUnique({ where: { slug: 'local-milk' } })
  const localCurdCategory = await prisma.category.findUnique({ where: { slug: 'local-curd' } })
  const freshGheeCategory = await prisma.category.findUnique({ where: { slug: 'fresh-ghee' } })

  const amulBrand = await prisma.brand.findUnique({ where: { name: 'Amul' } })

  await prisma.product.createMany({
    data: [
      // Branded Milk - Amul
      {
        name: 'Amul Full Cream Milk',
        slug: 'amul-full-cream-milk',
        description: 'Rich and creamy full cream milk from Amul',
        categoryId: brandedMilkCategory?.id ?? '',
        brandId: amulBrand?.id ?? undefined,
        isFeatured: true,
        hasVariants: false,
        stockQuantity: 100,
      },
      {
        name: 'Amul Skim Milk',
        slug: 'amul-skim-milk',
        description: 'Low-fat skim milk for health-conscious customers',
        categoryId: brandedMilkCategory?.id ?? '',
        brandId: amulBrand?.id ?? undefined,
        hasVariants: false,
        stockQuantity: 100,
      },
      // Local Milk
      {
        name: 'Local Fresh Milk',
        slug: 'local-fresh-milk',
        description: 'Fresh milk delivered same day',
        categoryId: localMilkCategory?.id ?? '',
        isFeatured: true,
        hasVariants: true,
        stockQuantity: 100,
      },
      // Local Curd
      {
        name: 'Local Curd',
        slug: 'local-curd',
        description: 'Fresh homemade curd, set naturally',
        categoryId: localCurdCategory?.id ?? '',
        hasVariants: true,
        stockQuantity: 100,
      },
      // Fresh Ghee
      {
        name: 'Fresh Ghee',
        slug: 'fresh-ghee',
        description: 'Pure grass-fed ghee, rich in flavor',
        categoryId: freshGheeCategory?.id ?? '',
        isFeatured: true,
        hasVariants: true,
        stockQuantity: 50,
      },
    ],
    skipDuplicates: true
  })

  // Create product variants for Local Milk
  const localMilk = await prisma.product.findUnique({ where: { slug: 'local-fresh-milk' } })
  if (localMilk) {
    await prisma.productVariant.createMany({
      data: [
        {
          productId: localMilk.id,
          name: '500ml',
          quantity: '500ml',
          price: 45,
        },
        {
          productId: localMilk.id,
          name: '1 litre',
          quantity: '1 litre',
          price: 80,
        },
      ],
      skipDuplicates: true
    })
  }

  // Create product variants for Local Curd
  const localCurd = await prisma.product.findUnique({ where: { slug: 'local-curd' } })
  if (localCurd) {
    await prisma.productVariant.createMany({
      data: [
        {
          productId: localCurd.id,
          name: '₹10',
          quantity: '100g',
          price: 10,
        },
        {
          productId: localCurd.id,
          name: '₹20',
          quantity: '200g',
          price: 20,
        },
        {
          productId: localCurd.id,
          name: '500ml',
          quantity: '500g',
          price: 45,
        },
        {
          productId: localCurd.id,
          name: '1 litre',
          quantity: '1kg',
          price: 80,
        },
      ],
      skipDuplicates: true
    })
  }

  // Create product variants for Fresh Ghee
  const freshGhee = await prisma.product.findUnique({ where: { slug: 'fresh-ghee' } })
  if (freshGhee) {
    await prisma.productVariant.createMany({
      data: [
        {
          productId: freshGhee.id,
          name: '350g',
          quantity: '350g',
          price: 280,
        },
        {
          productId: freshGhee.id,
          name: '500g',
          quantity: '500g',
          price: 380,
        },
      ],
      skipDuplicates: true
    })
  }

  // Create delivery areas
  await prisma.deliveryArea.createMany({
    data: [
      {
        name: 'Central Area',
        city: 'Pune',
        state: 'Maharashtra',
        deliveryCharge: 50,
        minimumOrder: 500,
        isAvailable: true,
      },
      {
        name: 'East Area',
        city: 'Pune',
        state: 'Maharashtra',
        deliveryCharge: 50,
        minimumOrder: 500,
        isAvailable: true,
      },
      {
        name: 'West Area',
        city: 'Pune',
        state: 'Maharashtra',
        deliveryCharge: 50,
        minimumOrder: 500,
        isAvailable: true,
      },
      {
        name: 'North Area',
        city: 'Pune',
        state: 'Maharashtra',
        deliveryCharge: 70,
        minimumOrder: 500,
        isAvailable: true,
      },
      {
        name: 'South Area',
        city: 'Pune',
        state: 'Maharashtra',
        deliveryCharge: 70,
        minimumOrder: 500,
        isAvailable: true,
      },
    ],
    skipDuplicates: true
  })

  // Create website settings
  await prisma.websiteSetting.createMany({
    data: [
      { key: 'site_title', value: 'Pavan Milk Dairy Products', description: 'Website title' },
      { key: 'site_description', value: 'Premium dairy products delivered fresh to your door', description: 'Website meta description' },
      { key: 'contact_phone', value: '+91 8522802935', description: 'Business contact phone' },
      { key: 'contact_email', value: 'info@pavanmilk.com', description: 'Business contact email' },
      { key: 'business_address', value: 'Pune, Maharashtra, India', description: 'Business address' },
    ],
    skipDuplicates: true
  })

  console.log('Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })