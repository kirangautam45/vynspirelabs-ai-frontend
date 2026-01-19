'use client'

import Link from 'next/link'
import {
  ArrowRight,
  FileText,
  Shield,
  Zap,
  Moon,
  Sun,
  Palette,
} from 'lucide-react'
import { Button } from '@/components/ui'
import { useThemeStore } from '@/store/themeStore'
import { useAuthStore } from '@/store/authStore'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function LandingPage() {
  const { resolvedTheme, toggleTheme } = useThemeStore()
  const { isAuthenticated } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/dashboard')
    }
  }, [isAuthenticated, router])

  const features = [
    {
      icon: FileText,
      title: 'Rich Text Editor',
      description: 'Write posts with our TipTap-powered editor.',
    },
    {
      icon: Shield,
      title: 'Secure Auth',
      description: 'JWT-based authentication for your account.',
    },
    {
      icon: Zap,
      title: 'Fast Performance',
      description: 'Built with Next.js App Router.',
    },
    {
      icon: Palette,
      title: 'Dark Mode',
      description: 'Switch between light and dark themes.',
    },
  ]

  return (
    <div className='min-h-screen flex flex-col'>
      {/* Header */}
      <header className='sticky top-0 z-50 bg-background border-b border-border'>
        <div className='container mx-auto px-4 py-4 flex items-center justify-between'>
          <div className='font-bold text-xl'>Blog App</div>
          <div className='flex items-center gap-3'>
            <Button
              variant='ghost'
              size='sm'
              onClick={toggleTheme}
              aria-label='Toggle theme'
            >
              {resolvedTheme === 'dark' ? (
                <Sun className='h-5 w-5' />
              ) : (
                <Moon className='h-5 w-5' />
              )}
            </Button>
            <Link href='/login'>
              <Button variant='ghost' size='sm'>
                Login
              </Button>
            </Link>
            <Link href='/register'>
              <Button size='sm'>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className='flex-1'>
        <section className='py-20 md:py-32'>
          <div className='container mx-auto px-4 text-center'>
            <h1 className='text-4xl md:text-6xl font-bold tracking-tight mb-6'>
              Share Your Stories
            </h1>
            <p className='text-lg text-muted-foreground max-w-xl mx-auto mb-8'>
              A simple blog platform with a rich text editor and everything you
              need to create content.
            </p>
            <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
              <Link href='/register'>
                <Button size='lg'>
                  Start Writing
                  <ArrowRight className='ml-2 h-5 w-5' />
                </Button>
              </Link>
              <Link href='/login'>
                <Button variant='outline' size='lg'>
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className='py-20 border-t border-border'>
          <div className='container mx-auto px-4'>
            <h2 className='text-2xl md:text-3xl font-bold text-center mb-12'>
              Features
            </h2>
            <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-4'>
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className='p-6 rounded-lg border border-border bg-card'
                >
                  <feature.icon className='h-8 w-8 text-primary mb-4' />
                  <h3 className='font-semibold mb-2'>{feature.title}</h3>
                  <p className='text-sm text-muted-foreground'>
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className='py-20 border-t border-border'>
          <div className='container mx-auto px-4 text-center'>
            <h2 className='text-2xl md:text-3xl font-bold mb-4'>
              Ready to Get Started?
            </h2>
            <p className='text-muted-foreground mb-8'>
              Create your account and start sharing your stories.
            </p>
            <Link href='/register'>
              <Button size='lg'>
                Create Account
                <ArrowRight className='ml-2 h-5 w-5' />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className='border-t border-border py-6'>
        <div className='container mx-auto px-4 text-center text-sm text-muted-foreground'>
          &copy; {new Date().getFullYear()} Blog App
        </div>
      </footer>
    </div>
  )
}
