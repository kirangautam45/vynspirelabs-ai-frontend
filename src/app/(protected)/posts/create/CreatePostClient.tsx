'use client'

import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui'
import { PostForm } from '@/components/forms'
import { usePosts } from '@/hooks/usePosts'
import { PostFormData } from '@/lib/validations/postSchema'
import toast from 'react-hot-toast'

export default function CreatePostClient() {
  const router = useRouter()
  const { create, isLoading, error, clearError } = usePosts()

  const handleSubmit = async (data: PostFormData) => {
    try {
      const post = await create(data)
      toast.success('Post created successfully!')
      router.push(`/posts/${post.id}`)
    } catch {
      toast.error('Failed to create post')
    }
  }

  return (
    <div className='max-w-3xl mx-auto'>
      <div className='mb-6'>
        <Link
          href='/posts'
          className='inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors'
        >
          <ArrowLeft className='h-4 w-4 mr-1' />
          Back to posts
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Create New Post</CardTitle>
          <CardDescription>Write and publish a new blog post</CardDescription>
        </CardHeader>
        <CardContent>
          <PostForm
            onSubmit={handleSubmit}
            isLoading={isLoading}
            error={error}
            onClearError={clearError}
            submitLabel='Publish Post'
          />
        </CardContent>
      </Card>
    </div>
  )
}
