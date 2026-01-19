'use client'

import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Button, Input, Alert } from '@/components/ui'
import { registerSchema, RegisterFormData } from '@/lib/validations/authSchema'
import { useAuth } from '@/hooks/useAuth'

export function RegisterForm() {
  const { register: registerUser, isLoading, error, clearError } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: yupResolver(registerSchema),
  })

  const onSubmit = async (data: RegisterFormData) => {
    try {
      await registerUser(data)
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
        label='Name'
        type='text'
        placeholder='Enter your name'
        error={errors.name?.message}
        {...register('name')}
      />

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
        placeholder='Create a password'
        error={errors.password?.message}
        {...register('password')}
      />

      <Input
        label='Confirm Password'
        type='password'
        placeholder='Confirm your password'
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />

      <Button type='submit' className='w-full' isLoading={isLoading}>
        Create Account
      </Button>

      <p className='text-center text-xs text-muted-foreground'>
        Your credentials will be stored locally in your browser.
      </p>
    </form>
  )
}
