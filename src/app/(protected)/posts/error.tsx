'use client'

import { useEffect } from 'react'
import { AlertTriangle, RefreshCw, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button, Card, CardContent } from '@/components/ui'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function PostsError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('Posts page error:', error)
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
              <h2 className='text-xl font-semibold'>Failed to load posts</h2>
              <p className='text-sm text-muted-foreground'>
                We couldn&apos;t load the posts. Please try again.
              </p>
            </div>
            <div className='flex gap-3'>
              <Button onClick={reset} variant='outline'>
                <RefreshCw className='h-4 w-4 mr-2' />
                Retry
              </Button>
              <Link href='/dashboard'>
                <Button>
                  <ArrowLeft className='h-4 w-4 mr-2' />
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
