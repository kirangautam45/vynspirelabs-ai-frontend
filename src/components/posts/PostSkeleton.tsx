'use client'

import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui'

export function PostSkeleton() {
  return (
    <Card className='flex flex-col h-full animate-pulse'>
      <CardHeader>
        <div className='h-6 bg-muted rounded w-3/4' />
      </CardHeader>
      <CardContent className='flex-1'>
        <div className='space-y-2'>
          <div className='h-4 bg-muted rounded w-full' />
          <div className='h-4 bg-muted rounded w-full' />
          <div className='h-4 bg-muted rounded w-2/3' />
        </div>
      </CardContent>
      <CardFooter className='pt-4 border-t border-border'>
        <div className='h-8 bg-muted rounded w-24' />
      </CardFooter>
    </Card>
  )
}

export function PostDetailSkeleton() {
  return (
    <article className='max-w-3xl mx-auto animate-pulse'>
      <div className='mb-6'>
        <div className='h-4 bg-muted rounded w-24' />
      </div>

      <Card>
        <div className='p-6 md:p-8'>
          <header className='mb-6'>
            <div className='h-8 bg-muted rounded w-2/3 mb-4' />
            <div className='flex items-center gap-4'>
              <div className='h-4 bg-muted rounded w-20' />
              <div className='h-4 bg-muted rounded w-24' />
            </div>
          </header>

          <div className='space-y-3'>
            <div className='h-4 bg-muted rounded w-full' />
            <div className='h-4 bg-muted rounded w-full' />
            <div className='h-4 bg-muted rounded w-5/6' />
            <div className='h-4 bg-muted rounded w-full' />
            <div className='h-4 bg-muted rounded w-3/4' />
          </div>
        </div>
      </Card>
    </article>
  )
}
