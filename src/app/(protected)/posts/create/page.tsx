import type { Metadata } from 'next'
import CreatePostClient from './CreatePostClient'

export const metadata: Metadata = {
  title: 'Create Post | Blog App',
  description: 'Write and publish a new blog post to share with the community.',
}

export default function CreatePostPage() {
  return <CreatePostClient />
}
