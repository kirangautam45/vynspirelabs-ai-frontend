'use client'

import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { useSearchParams } from 'next/navigation'
import { Button, Input, Alert } from '@/components/ui'
import { loginSchema, LoginFormData } from '@/lib/validations/authSchema'
import { useAuth } from '@/hooks/useAuth'

export function LoginForm() {
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get('callbackUrl')
  const { login, isLoading, error, clearError } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema),
  })

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data, callbackUrl || undefined)
    } catch {
      // Error is handled by the store
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
      {error && (
        <Alert variant='error' onDismiss={clearError}>
          {error}
        </Alert>
      )}

      <Input
        label='Email'
        type='email'
        placeholder='Enter your email'
        error={errors.email?.message}
        {...register('email')}
      />

      <Input
        label='Password'
        type='password'
        placeholder='Enter your password'
        error={errors.password?.message}
        {...register('password')}
      />

      <Button type='submit' className='w-full' isLoading={isLoading}>
        Sign In
      </Button>

      <p className='text-center text-sm text-muted-foreground'>
        Don&apos;t have an account? Register first to create your credentials.
      </p>
    </form>
  )
}
