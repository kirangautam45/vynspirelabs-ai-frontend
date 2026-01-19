'use client'

import { useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Alert,
} from '@/components/ui'
import { PostForm } from '@/components/forms'
import { PostDetailSkeleton } from '@/components/posts'
import { usePosts } from '@/hooks/usePosts'
import { PostFormData } from '@/lib/validations/postSchema'
import { useAuthStore } from '@/store/authStore'
import toast from 'react-hot-toast'

export default function EditPostPage() {
  const params = useParams()
  const router = useRouter()
  const id = Number(params.id)
  const user = useAuthStore((state) => state.user)

  const {
    selectedPost,
    isLoading,
    error,
    loadPost,
    update,
    clearError,
    clearSelectedPost,
  } = usePosts()

  useEffect(() => {
    if (id) {
      loadPost(id)
    }
    return () => {
      clearSelectedPost()
    }
  }, [id, loadPost, clearSelectedPost])

  const handleSubmit = async (data: PostFormData) => {
    try {
      await update(id, data)
      toast.success('Post updated successfully!')
      router.push(`/posts/${id}`)
    } catch {
      toast.error('Failed to update post')
    }
  }

  if (isLoading && !selectedPost) {
    return <PostDetailSkeleton />
  }

  if (error) {
    return <Alert variant='error'>{error}</Alert>
  }

  if (!selectedPost) {
    return (
      <Alert variant='warning'>Post not found. It may have been deleted.</Alert>
    )
  }

  if (selectedPost.userId !== user?.id) {
    return (
      <Alert variant='error'>
        You don&apos;t have permission to edit this post.
      </Alert>
    )
  }

  return (
    <div className='max-w-3xl mx-auto'>
      <div className='mb-6'>
        <Link
          href={`/posts/${id}`}
          className='inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors'
        >
          <ArrowLeft className='h-4 w-4 mr-1' />
          Back to post
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Edit Post</CardTitle>
          <CardDescription>Make changes to your blog post</CardDescription>
        </CardHeader>
        <CardContent>
          <PostForm
            onSubmit={handleSubmit}
            initialData={selectedPost}
            isLoading={isLoading}
            error={error}
            onClearError={clearError}
            submitLabel='Update Post'
          />
        </CardContent>
      </Card>
    </div>
  )
}
