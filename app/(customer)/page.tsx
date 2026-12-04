'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Phone, Truck, Shield, Clock, Star, Leaf, ChevronLeft, ChevronRight } from 'lucide-react'
import ProductCard from '@/components/ProductCard'
import { formatCurrency } from '@/lib/utils'

interface Product {
  id: string
  name: string
  slug: string
  description?: string | null
  mainImageUrl?: string | null
  categoryId: string
  isFeatured: boolean
  isAvailable: boolean
  stockQuantity: number
  hasVariants: boolean
  variants?: {
    id: string
    name: string
    quantity: string
    price: number
  }[]
  category?: { name: string }
  brand?: { name: string } | null
}

interface Category {
  id: string
  name: string
  slug: string
  imageUrl?: string | null
  productCount: number
}

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [testimonialsIndex, setTestimonialsIndex] = useState(0)

  // WhatsApp number
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+918522802935'
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`

  useEffect(() => {
    // Fetch products
    fetch('/api/products?featured=true')
      .then(res => res.json())
      .then(data => {
        setFeaturedProducts(data)
        setProducts(data)
      })
      .catch(err => console.error('Failed to fetch products:', err))

    // Fetch all products
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data)
      })
      .catch(err => console.error('Failed to fetch products:', err))

    // New categories as per requirements
    const newCategories: Category[] = [
      { id: 'cat-1', name: 'Fresh Milk', slug: 'fresh-milk', imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300', productCount: 12 },
      { id: 'cat-2', name: 'Curd & Yogurt', slug: 'curd-yogurt', imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300', productCount: 8 },
      { id: 'cat-3', name: 'Paneer & Cheese', slug: 'paneer-cheese', imageUrl: 'https://images.unsplash.com/photo-1615183554789-2d4d8f5b5b5b?w=300', productCount: 6 },
      { id: 'cat-4', name: 'Ghee & Butter', slug: 'ghee-butter', imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300', productCount: 5 },
      { id: 'cat-5', name: 'Dairy Drinks', slug: 'dairy-drinks', imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300', productCount: 4 },
      { id: 'cat-6', name: 'Milk Sweets', slug: 'milk-sweets', imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300', productCount: 7 },
    ]
    setCategories(newCategories)

    setLoading(false)
  }, [])

  // Testimonials Data
  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Koregaon Park, Pune',
      rating: 5,
      text: 'Best milk delivery service in Pune! The milk is always fresh and delivered on time. Their local curd is amazing - thick and creamy just like homemade.',
    },
    {
      name: 'Rajesh Patil',
      location: 'Baner, Pune',
      rating: 5,
      text: 'I\'ve been ordering from Pavan Milk for 6 months now. The ghee is pure and aromatic, exactly what I was looking for. Highly recommended!',
    },
    {
      name: 'Anita Deshmukh',
      location: 'Hinjewadi, Pune',
      rating: 5,
      text: 'Convenient WhatsApp ordering, fresh products daily, and very responsive customer service. The delivery team is polite and punctual.',
    },
  ]

  const nextTestimonial = () => setTestimonialsIndex((i) => (i + 1) % testimonials.length)
  const prevTestimonial = () => setTestimonialsIndex((i) => (i - 1 + testimonials.length) % testimonials.length)

  // Hero section stats
  const stats = [
    { icon: Leaf, label: '100% Fresh', desc: 'Farm to doorstep daily' },
    { icon: Truck, label: 'Free Delivery', desc: 'On orders above ₹999' },
    { icon: Shield, label: 'Quality Assured', desc: 'FSSAI certified products' },
    { icon: Clock, label: 'Morning Delivery', desc: '5 AM - 8 AM daily' },
  ]

  // Why choose us features
  const features = [
    { icon: Leaf, title: 'Farm Fresh Daily', desc: 'Milk sourced directly from local dairy farms every morning, ensuring maximum freshness and nutrition.' },
    { icon: Shield, title: 'Quality Guaranteed', desc: 'All products undergo strict quality checks and are FSSAI certified for your family\'s safety.' },
    { icon: Truck, title: 'Doorstep Delivery', desc: 'Convenient daily delivery to your doorstep between 5 AM - 8 AM. Never run out of milk again!' },
    { icon: Star, title: 'Traditional Methods', desc: 'Our ghee and curd are made using traditional Bilona and hand-churning methods for authentic taste.' },
    { icon: Phone, title: 'Easy WhatsApp Order', desc: 'Place orders, modify subscriptions, or ask questions instantly via WhatsApp.' },
    { icon: Clock, title: 'Flexible Subscription', desc: 'Daily, alternate day, or custom schedule. Modify or pause anytime with no hassle.' },
  ]

  const bestSelling = products.filter(p => p.isFeatured).slice(0, 8)

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-cream-100 via-cream-50 to-white min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2760%27 height=%2760%27 viewBox=%270 0 60 60%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cg fill=%27none%27 fill-rule=%27evenodd%27%3E%3Cg fill=%27%23166534%27 fill-opacity=%270.03%27%3E%3Cpath d=%27M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 36v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 6V0H4v4H0v2h4v4h2V6h4V4H6z%27/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-block bg-forest-green/10 text-forest-green px-4 py-2 rounded-full text-sm font-semibold">
                Fresh Daily Delivery
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Fresh Dairy Products{' '}
                <span className="text-forest-green">Delivered to Your Doorstep</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-xl">
                Experience the taste of pure, unadulterated milk and dairy products sourced directly from local farms.
                Delivered fresh to your doorstep every morning between 5 AM - 8 AM.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  href="/products"
                  className="btn-primary inline-flex items-center space-x-2 text-lg px-8 py-4"
                >
                  <span>Shop Now</span>
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center space-x-2 text-lg px-8 py-4"
                >
                  <Phone className="w-5 h-5" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>
              <div className="flex items-center space-x-6 text-sm text-gray-500 pt-4">
                <div className="flex items-center space-x-1">
                  <Star className="w-5 h-5 text-amber-400 fill-current" />
                  <span>4.9/5 Rating</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Truck className="w-5 h-5" />
                  <span>500+ Daily Deliveries</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Leaf className="w-5 h-5" />
                  <span>100% Fresh</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-2">
                <img
                  src="https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80"
                  alt="Fresh dairy products delivered"
                  className="w-full rounded-2xl"
                />
              </div>
              {/* Floating badges */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-forest-green/10 rounded-xl flex items-center justify-center">
                    <Truck className="w-6 h-6 text-forest-green" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Daily Delivery</p>
                    <p className="text-sm text-gray-500">5 AM - 8 AM</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Order on WhatsApp</p>
                    <p className="text-sm text-gray-500">+91 8522802935</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-forest-green/10 rounded-2xl flex items-center justify-center">
                  <stat.icon className="w-8 h-8 text-forest-green" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{stat.label}</h3>
                <p className="text-sm text-gray-500 mt-1">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Shop by Category</h2>
            <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
              Discover our wide range of premium dairy products carefully selected for your family
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/products?category=${category.slug}`}
                className="group relative aspect-square rounded-2xl overflow-hidden shadow-soft hover:shadow-soft-lg transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
                {category.imageUrl && (
                  <img
                    src={category.imageUrl}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                  <h3 className="text-xl font-bold text-white">{category.name}</h3>
                  <p className="text-white/80 text-sm mt-1">{category.productCount} products</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Selling Products */}
      <section className="py-16 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Best Selling Products</h2>
              <p className="text-gray-600 mt-1">Customer favorites delivered fresh daily</p>
            </div>
            <Link
              href="/products"
              className="btn-secondary hidden sm:inline-flex items-center space-x-2"
            >
              <span>View All</span>
            </Link>
          </div>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="animate-pulse bg-white rounded-2xl h-80" />
              ))}
            </div>
          ) : bestSelling.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {bestSelling.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">No products available yet</p>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Why Choose Pavan Milk Dairy?</h2>
            <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
              We are committed to delivering the purest, freshest dairy products with unmatched convenience
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl shadow-soft hover:shadow-soft-lg transition-all duration-300 border border-gray-100"
              >
                <div className="w-14 h-14 bg-forest-green/10 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-forest-green" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Fresh Delivery Section */}
      <section className="py-20 bg-forest-green text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Daily Fresh Delivery to Your Doorstep
              </h2>
              <p className="text-white/90 text-lg mb-8">
                Wake up to fresh milk at your doorstep every morning. Our reliable delivery network ensures
                you never miss your daily dose of nutrition. Subscribe once, and we take care of the rest.
              </p>
              <ul className="space-y-4">
                {[
                  'Subscribe to daily, alternate day, or custom schedules',
                  'Modify or pause delivery anytime via WhatsApp',
                  'Fresh milk delivered between 5 AM - 8 AM',
                  'No long-term commitment required',
                  'Easy billing - pay weekly or monthly'
                ].map((item, i) => (
                  <li key={i} className="flex items-center space-x-3 text-white/90">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto">
                <img
                  src="https://images.unsplash.com/photo-1587623668604-fc2c7d85f8c7?w=400&auto=format&fit=crop&q=80"
                  alt="Morning delivery"
                  className="w-full h-full object-cover rounded-3xl shadow-2xl"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 md:-left-10 bg-white rounded-2xl shadow-xl p-5 text-forest-green max-w-xs">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-forest-green rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Daily Delivery</p>
                    <p className="text-sm text-gray-500">5:00 AM - 8:00 AM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">What Our Customers Say</h2>
            <p className="text-gray-600 mt-2">Trusted by hundreds of families across Pune</p>
          </div>
          <div className="relative max-w-3xl mx-auto">
            <div className="overflow-hidden">
              <div className="flex transition-transform duration-500" style={{ transform: `translateX(-${testimonialsIndex * 100}%)` }}>
                {testimonials.map((testimonial) => (
                  <div key={testimonial.name} className="w-full flex-shrink-0 px-4">
                    <div className="bg-white rounded-3xl shadow-soft-lg p-8 md:p-12 text-center">
                      <div className="flex justify-center space-x-1 mb-6">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-6 h-6 text-amber-400 fill-current" />
                        ))}
                      </div>
                      <p className="text-xl text-gray-700 mb-6 leading-relaxed">"{testimonial.text}"</p>
                      <div className="border-t border-gray-100 pt-6">
                        <p className="font-bold text-gray-900">{testimonial.name}</p>
                        <p className="text-gray-500 text-sm">{testimonial.location}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center space-x-3 mt-8">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full border border-gray-200 hover:border-forest-green hover:bg-forest-green/10 flex items-center justify-center transition-all"
              >
                <ChevronLeft className="w-6 h-6 text-gray-700" />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full border border-gray-200 hover:border-forest-green hover:bg-forest-green/10 flex items-center justify-center transition-all"
              >
                <ChevronRight className="w-6 h-6 text-gray-700" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Ready to Order Fresh Dairy?</h2>
          <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
            Browse our premium dairy products or place your order instantly via WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="btn-primary inline-flex items-center space-x-3 text-lg px-8 py-4"
            >
              <span>Browse Products</span>
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg hover:shadow-xl"
            >
              <Phone className="w-6 h-6" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
          <p className="text-white/50 text-sm mt-4">
            Or call us at <span className="font-medium">+91 8522802935</span>
          </p>
        </div>
      </section>
    </div>
  )
}