'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { usePathname } from 'next/navigation'

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const hideNavFooter = pathname.startsWith('/admin')

  return (
    <>
      {!hideNavFooter && <Navbar />}
      <main className="pt-20 min-h-screen bg-milk-white">
        {children}
      </main>
      {!hideNavFooter && <Footer />}
    </>
  )
}