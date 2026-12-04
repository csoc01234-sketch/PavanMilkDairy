import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, Package, Heart } from 'lucide-react'

export default function Footer() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+918522802935'
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-forest-green rounded-full flex items-center justify-center">
                <span className="text-white text-xl font-bold">M</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Pavan Milk Dairy</h3>
                <p className="text-xs text-gray-400">Premium Dairy Products</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 text-sm">
              Delivering 100% pure, farm-fresh milk and dairy products directly to your doorstep every morning.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-forest-green transition-colors flex items-center space-x-2">
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-forest-green transition-colors flex items-center space-x-2">
                  <span>Products</span>
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-forest-green transition-colors flex items-center space-x-2">
                  <Package className="w-4 h-4" />
                  <span>My Orders</span>
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-forest-green transition-colors flex items-center space-x-2">
                  <Heart className="w-4 h-4" />
                  <span>Account</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-forest-green transition-colors flex items-center space-x-2">
                  <span>Contact Us</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/privacy" className="hover:text-forest-green transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-forest-green transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/delivery-info" className="hover:text-forest-green transition-colors">
                  Delivery Information
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-forest-green transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-forest-green flex-shrink-0 mt-0.5" />
                <span>Pune, Maharashtra, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-forest-green flex-shrink-0" />
                <span>+91 8522802935</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-forest-green flex-shrink-0" />
                <span>info@pavanmilk.com</span>
              </li>
              <li className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-forest-green flex-shrink-0" />
                <span>Daily Delivery: 5 AM - 8 AM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Pavan Milk Dairy. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Made with care for fresh dairy delivery</p>
        </div>
      </div>
    </footer>
  )
}