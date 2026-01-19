import type { Metadata } from 'next'
import PostsClient from './PostsClient'

export const metadata: Metadata = {
  title: 'All Posts | Blog App',
  description: 'Browse, search, and filter all blog posts from the community.',
}

export default function PostsPage() {
  return <PostsClient />
}
