'use client'

import { Heart } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className='border-t border-border bg-background'>
      <div className='container mx-auto px-4 py-6'>
        <div className='flex flex-col md:flex-row items-center justify-between gap-4'>
          <p className='text-sm text-muted-foreground'>
            &copy; {currentYear} BlogApp. All rights reserved.
          </p>
          <p className='flex items-center gap-1 text-sm text-muted-foreground'>
            Made with <Heart className='h-4 w-4 text-red-500 fill-red-500' />{' '}
            using Next.js
          </p>
        </div>
      </div>
    </footer>
  )
}
