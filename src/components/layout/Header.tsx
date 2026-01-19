'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Sun, Moon, LogOut, User, Plus } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui'
import { useAuth } from '@/hooks/useAuth'
import { useThemeStore } from '@/store/themeStore'

export function Header() {
  const pathname = usePathname()
  const { user, isAuthenticated, logout } = useAuth()
  const { resolvedTheme, toggleTheme } = useThemeStore()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/posts', label: 'Posts' },
  ]

  const isActive = (href: string) => pathname === href

  return (
    <header className='sticky top-0 z-40 w-full border-b border-border bg-background'>
      <div className='container mx-auto px-4'>
        <div className='flex h-16 items-center justify-between'>
          <div className='flex items-center gap-8'>
            <Link
              href={isAuthenticated ? '/dashboard' : '/'}
              className='font-bold text-xl'
            >
              Blog App
            </Link>

            {isAuthenticated && (
              <nav className='hidden md:flex items-center gap-1'>
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                      isActive(link.href)
                        ? 'bg-primary/10 text-primary'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary',
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            )}
          </div>

          <div className='flex items-center gap-2'>
            {isAuthenticated && (
              <Link href='/posts/create' className='hidden sm:block'>
                <Button size='sm'>
                  <Plus className='h-4 w-4 mr-1' />
                  New Post
                </Button>
              </Link>
            )}

            <Button
              variant='ghost'
              size='sm'
              onClick={toggleTheme}
              aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
              className='h-10 w-10 p-0'
            >
              {resolvedTheme === 'dark' ? (
                <Sun className='h-5 w-5' />
              ) : (
                <Moon className='h-5 w-5' />
              )}
            </Button>

            {isAuthenticated ? (
              <>
                <div className='hidden md:flex items-center gap-2'>
                  <div className='flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary'>
                    <div className='h-6 w-6 rounded-full bg-primary flex items-center justify-center'>
                      <User className='h-3.5 w-3.5 text-primary-foreground' />
                    </div>
                    <span className='text-sm font-medium'>{user?.name}</span>
                  </div>
                  <Button
                    variant='ghost'
                    size='sm'
                    onClick={logout}
                    className='h-10 w-10 p-0 text-muted-foreground hover:text-destructive'
                    aria-label='Logout'
                  >
                    <LogOut className='h-5 w-5' />
                  </Button>
                </div>

                <Button
                  variant='ghost'
                  size='sm'
                  className='md:hidden h-10 w-10 p-0'
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  aria-label='Toggle menu'
                  aria-expanded={isMobileMenuOpen}
                >
                  {isMobileMenuOpen ? (
                    <X className='h-5 w-5' />
                  ) : (
                    <Menu className='h-5 w-5' />
                  )}
                </Button>
              </>
            ) : (
              <div className='flex items-center gap-2'>
                <Link href='/login'>
                  <Button variant='ghost' size='sm'>
                    Login
                  </Button>
                </Link>
                <Link href='/register'>
                  <Button size='sm'>Sign Up</Button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile menu */}
        {isAuthenticated && isMobileMenuOpen && (
          <div className='md:hidden border-t border-border py-4'>
            <nav className='flex flex-col gap-1'>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    'px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                    isActive(link.href)
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary',
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href='/posts/create'
                onClick={() => setIsMobileMenuOpen(false)}
                className='px-4 py-3 rounded-lg text-sm font-medium bg-primary text-primary-foreground flex items-center gap-2'
              >
                <Plus className='h-4 w-4' />
                Create New Post
              </Link>
              <div className='mt-3 pt-3 border-t border-border'>
                <div className='flex items-center gap-3 px-4 py-2'>
                  <div className='h-8 w-8 rounded-full bg-primary flex items-center justify-center'>
                    <User className='h-4 w-4 text-primary-foreground' />
                  </div>
                  <div>
                    <p className='text-sm font-medium'>{user?.name}</p>
                    <p className='text-xs text-muted-foreground'>
                      {user?.email}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false)
                    logout()
                  }}
                  className='w-full flex items-center gap-2 px-4 py-3 mt-2 text-sm font-medium text-destructive hover:bg-destructive/10 rounded-lg transition-colors'
                >
                  <LogOut className='h-4 w-4' />
                  Logout
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
