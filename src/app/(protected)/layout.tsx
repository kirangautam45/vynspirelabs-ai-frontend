'use client'

import { AuthGuard } from '@/components/AuthGuard'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthGuard>
      <div className='min-h-screen flex flex-col'>
        <Header />
        <main className='flex-1 container mx-auto px-4 py-8'>{children}</main>
        <Footer />
      </div>
    </AuthGuard>
  )
}
