import type { Metadata } from 'next'
import RegisterClient from './RegisterClient'

export const metadata: Metadata = {
  title: 'Create Account | Blog App',
  description: 'Create a new account to start writing and publishing your blog posts.',
}

export default function RegisterPage() {
  return <RegisterClient />
}
