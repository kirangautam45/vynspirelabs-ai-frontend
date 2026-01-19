'use client'

import Link from 'next/link'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui'
import { LoginForm } from '@/components/forms'
import { GuestGuard } from '@/components/AuthGuard'

export default function LoginClient() {
  return (
    <GuestGuard>
      <Card>
        <CardHeader className='text-center'>
          <CardTitle>Welcome Back</CardTitle>
          <CardDescription>Sign in to your account to continue</CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
        <CardFooter className='justify-center'>
          <p className='text-sm text-muted-foreground'>
            Don&apos;t have an account?{' '}
            <Link
              href='/register'
              className='text-primary font-medium hover:underline'
            >
              Sign up
            </Link>
          </p>
        </CardFooter>
      </Card>
    </GuestGuard>
  )
}
