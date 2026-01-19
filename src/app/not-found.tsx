import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui'

export default function NotFound() {
  return (
    <div className='flex min-h-screen items-center justify-center p-4'>
      <div className='text-center space-y-6'>
        <div className='space-y-2'>
          <h1 className='text-7xl font-bold text-primary'>404</h1>
          <h2 className='text-2xl font-semibold'>Page Not Found</h2>
          <p className='text-muted-foreground max-w-md'>
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
        </div>
        <div className='flex gap-3 justify-center'>
          <Link href='/'>
            <Button variant='outline'>
              <ArrowLeft className='h-4 w-4 mr-2' />
              Go Back
            </Button>
          </Link>
          <Link href='/dashboard'>
            <Button>
              <Home className='h-4 w-4 mr-2' />
              Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
