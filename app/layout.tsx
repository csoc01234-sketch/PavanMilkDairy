import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'
import { CartProvider } from '@/lib/cart-context'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Pavan Milk Dairy Products',
  description: 'Premium dairy products delivered fresh to your door',
  openGraph: {
    title: 'Pavan Milk Dairy Products',
    description: 'Fresh milk, curd, ghee and more - Delivered at your doorstep',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
    <body className={`${inter.variable} antialiased bg-white text-gray-900`}>
      <CartProvider>
        {children}
        <Toaster position="top-right" toastOptions={{
          duration: 4000,
          style: {
            background: '#1a1a1a',
            color: '#fff',
          },
        }} />
      </CartProvider>
    </body>
    </html>
  )
}