import type { Metadata } from 'next'
import PostClient from './PostClient'

interface PostPageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { id } = await params

  return {
    title: `Post #${id} | Blog App`,
    description: 'Read the full blog post and engage with the content.',
  }
}

export default function PostPage() {
  return <PostClient />
}
