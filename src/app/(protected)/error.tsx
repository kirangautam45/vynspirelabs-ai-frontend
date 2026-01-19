'use client'

import { useEffect } from 'react'
import { AlertTriangle, RefreshCw, Home } from 'lucide-react'
import Link from 'next/link'
import { Button, Card, CardContent } from '@/components/ui'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ProtectedError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('Protected route error:', error)
  }, [error])

  return (
    <div className='flex min-h-[50vh] items-center justify-center p-4'>
      <Card className='w-full max-w-md'>
        <CardContent className='pt-6'>
          <div className='flex flex-col items-center text-center space-y-4'>
            <div className='rounded-full bg-destructive/10 p-3'>
              <AlertTriangle className='h-6 w-6 text-destructive' />
            </div>
            <div className='space-y-2'>
              <h2 className='text-xl font-semibold'>Something went wrong</h2>
              <p className='text-sm text-muted-foreground'>
                An error occurred while loading this page. Please try again.
              </p>
            </div>
            <div className='flex gap-3'>
              <Button onClick={reset} variant='outline'>
                <RefreshCw className='h-4 w-4 mr-2' />
                Try Again
              </Button>
              <Link href='/dashboard'>
                <Button>
                  <Home className='h-4 w-4 mr-2' />
                  Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
