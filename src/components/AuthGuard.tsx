'use client'

import { useEffect, ReactNode } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import { PageSpinner } from '@/components/ui'

interface AuthGuardProps {
  children: ReactNode
}

export function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { isAuthenticated, token } = useAuthStore()

  useEffect(() => {
    // Small delay to allow hydration
    const checkAuth = () => {
      if (!isAuthenticated || !token) {
        const callbackUrl = encodeURIComponent(pathname)
        router.replace(`/login?callbackUrl=${callbackUrl}`)
      }
    }

    // Use a small timeout to ensure store is hydrated
    const timeout = setTimeout(checkAuth, 100)
    return () => clearTimeout(timeout)
  }, [isAuthenticated, token, pathname, router])

  if (!isAuthenticated || !token) {
    return <PageSpinner />
  }

  return <>{children}</>
}

export function GuestGuard({ children }: AuthGuardProps) {
  const router = useRouter()
  const { isAuthenticated, token } = useAuthStore()

  useEffect(() => {
    if (isAuthenticated && token) {
      router.replace('/dashboard')
    }
  }, [isAuthenticated, token, router])

  if (isAuthenticated && token) {
    return <PageSpinner />
  }

  return <>{children}</>
}
