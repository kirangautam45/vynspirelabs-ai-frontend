'use client'

import { Post } from '@/types/post'
import { PostCard } from './PostCard'
import { PostSkeleton } from './PostSkeleton'
import { FileX } from 'lucide-react'

interface PostListProps {
  posts: Post[]
  isLoading?: boolean
  onDelete?: (id: number) => void
  emptyMessage?: string
}

export function PostList({
  posts,
  isLoading = false,
  onDelete,
  emptyMessage = 'No posts found',
}: PostListProps) {
  if (isLoading) {
    return (
      <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
        {Array.from({ length: 6 }).map((_, i) => (
          <PostSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (posts.length === 0) {
    return (
      <div className='flex flex-col items-center justify-center py-16 text-center'>
        <FileX className='h-16 w-16 text-muted-foreground/50 mb-4' />
        <h3 className='text-lg font-medium text-foreground mb-2'>
          {emptyMessage}
        </h3>
        <p className='text-sm text-muted-foreground max-w-sm'>
          When you create posts, they&apos;ll show up here.
        </p>
      </div>
    )
  }

  return (
    <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} onDelete={onDelete} />
      ))}
    </div>
  )
}
