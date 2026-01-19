import { Suspense } from 'react'
import Link from 'next/link'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className='min-h-screen flex flex-col items-center justify-center p-4 bg-secondary/30'>
      <div className='w-full max-w-md'>
        <Link href='/' className='flex items-center justify-center gap-2 mb-8'>
          <span className='text-2xl font-bold'>Blog App</span>
        </Link>
        <Suspense
          fallback={
            <div className='animate-pulse h-96 bg-card rounded-lg border border-border' />
          }
        >
          {children}
        </Suspense>
      </div>
    </div>
  )
}
