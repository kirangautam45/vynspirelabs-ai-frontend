'use client'

import { useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import { LoginCredentials, RegisterCredentials } from '@/types/auth'

export function useAuth() {
  const router = useRouter()
  const {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    login: storeLogin,
    register: storeRegister,
    logout: storeLogout,
    clearError,
  } = useAuthStore()

  const login = useCallback(
    async (credentials: LoginCredentials, redirectTo?: string) => {
      await storeLogin(credentials)
      router.push(redirectTo || '/dashboard')
    },
    [storeLogin, router],
  )

  const register = useCallback(
    async (credentials: RegisterCredentials, redirectTo?: string) => {
      await storeRegister(credentials)
      router.push(redirectTo || '/dashboard')
    },
    [storeRegister, router],
  )

  const logout = useCallback(() => {
    storeLogout()
    router.replace('/')
  }, [storeLogout, router])

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout,
    clearError,
  }
}
