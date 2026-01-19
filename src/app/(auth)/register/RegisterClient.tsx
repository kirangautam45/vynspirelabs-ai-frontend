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
import { RegisterForm } from '@/components/forms'
import { GuestGuard } from '@/components/AuthGuard'

export default function RegisterClient() {
  return (
    <GuestGuard>
      <Card>
        <CardHeader className='text-center'>
          <CardTitle>Create Account</CardTitle>
          <CardDescription>
            Sign up to start creating your blog posts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RegisterForm />
        </CardContent>
        <CardFooter className='justify-center'>
          <p className='text-sm text-muted-foreground'>
            Already have an account?{' '}
            <Link
              href='/login'
              className='text-primary font-medium hover:underline'
            >
              Sign in
            </Link>
          </p>
        </CardFooter>
      </Card>
    </GuestGuard>
  )
}
