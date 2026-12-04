'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { ShoppingCart, Menu, X, User, Phone, Package, Heart } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { Toaster, toast } from 'react-hot-toast'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { cartItems } = useCart()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+918522802935'
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`

  return (
    <>
      <Toaster />
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-soft-lg' : 'bg-white shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-dairy-green rounded-full flex items-center justify-center">
                <span className="text-white text-2xl font-bold">M</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Pavan Milk</h1>
                <p className="text-xs text-gray-500">Dairy Products</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="/"
                className="text-gray-700 hover:text-forest-green font-medium transition-colors"
              >
                Home
              </Link>
              <Link
                href="/products"
                className="text-gray-700 hover:text-forest-green font-medium transition-colors"
              >
                Products
              </Link>
              <Link
                href="/orders"
                className="text-gray-700 hover:text-forest-green font-medium transition-colors flex items-center space-x-1"
              >
                <Package className="w-4 h-4" />
                <span>My Orders</span>
              </Link>
              <Link
                href="/account"
                className="text-gray-700 hover:text-forest-green font-medium transition-colors flex items-center space-x-1"
              >
                <Heart className="w-4 h-4" />
                <span>Account</span>
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-forest-green font-medium transition-colors"
              >
                Contact
              </Link>
            </div>

            {/* Right Side */}
            <div className="hidden md:flex items-center space-x-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full font-medium transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>Order on WhatsApp</span>
              </a>
              <Link
                href="/cart"
                className="relative p-2 text-gray-700 hover:text-dairy-green transition-colors"
              >
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-dairy-green text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-dairy-green"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="block text-gray-700 hover:text-forest-green font-medium py-2"
              >
                Home
              </Link>
              <Link
                href="/products"
                onClick={() => setIsOpen(false)}
                className="block text-gray-700 hover:text-forest-green font-medium py-2"
              >
                Products
              </Link>
              <Link
                href="/orders"
                onClick={() => setIsOpen(false)}
                className="block text-gray-700 hover:text-forest-green font-medium py-2 flex items-center space-x-2"
              >
                <Package className="w-5 h-5" />
                <span>My Orders</span>
              </Link>
              <Link
                href="/account"
                onClick={() => setIsOpen(false)}
                className="block text-gray-700 hover:text-forest-green font-medium py-2 flex items-center space-x-2"
              >
                <Heart className="w-5 h-5" />
                <span>Account</span>
              </Link>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="block text-gray-700 hover:text-forest-green font-medium py-2"
              >
                Contact
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-full font-medium"
              >
                <Phone className="w-4 h-4" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}