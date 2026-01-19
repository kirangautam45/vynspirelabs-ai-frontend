import type { Metadata } from 'next'
import LoginClient from './LoginClient'

export const metadata: Metadata = {
  title: 'Sign In | Blog App',
  description: 'Sign in to your account to access your blog dashboard and manage your posts.',
}

export default function LoginPage() {
  return <LoginClient />
}
