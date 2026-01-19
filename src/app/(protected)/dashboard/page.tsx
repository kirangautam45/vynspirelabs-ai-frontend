import type { Metadata } from 'next'
import DashboardClient from './DashboardClient'

export const metadata: Metadata = {
  title: 'Dashboard | Blog App',
  description: 'View your blog statistics, manage your posts, and create new content.',
}

export default function DashboardPage() {
  return <DashboardClient />
}
