'use client'

import Link from 'next/link'
import { ArrowLeft, Edit, Trash2, Calendar, User } from 'lucide-react'
import { Card, CardContent, Button } from '@/components/ui'
import { Post } from '@/types/post'
import { useAuthStore } from '@/store/authStore'
import { useAuthor } from '@/store/postStore'

interface PostDetailProps {
  post: Post
  onDelete?: () => void
}

export function PostDetail({ post, onDelete }: PostDetailProps) {
  const user = useAuthStore((state) => state.user)
  const author = useAuthor(post.userId)
  const isOwner = user?.id === post.userId
  const authorName = author?.name || `User ${post.userId}`

  return (
    <article className='max-w-3xl mx-auto'>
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
        <CardContent className='p-6 md:p-8'>
          <header className='mb-6'>
            <div className='flex items-start justify-between gap-4 mb-4'>
              <h1 className='text-2xl md:text-3xl font-bold text-foreground'>
                {post.title}
              </h1>
              {post.isLocal && (
                <span className='shrink-0 text-xs bg-primary/10 text-primary px-2 py-1 rounded-full'>
                  Local
                </span>
              )}
            </div>

            <div className='flex items-center gap-4 text-sm text-muted-foreground'>
              <span className='flex items-center gap-1'>
                <User className='h-4 w-4' />
                {authorName}
              </span>
              <span className='flex items-center gap-1'>
                <Calendar className='h-4 w-4' />
                {new Date().toLocaleDateString()}
              </span>
            </div>
          </header>

          <div
            className='prose prose-sm md:prose max-w-none dark:prose-invert'
            dangerouslySetInnerHTML={{ __html: post.body }}
          />

          {isOwner && (
            <footer className='mt-8 pt-6 border-t border-border flex items-center gap-3'>
              <Link href={`/posts/${post.id}/edit`}>
                <Button variant='outline'>
                  <Edit className='h-4 w-4 mr-2' />
                  Edit Post
                </Button>
              </Link>
              <Button variant='destructive' onClick={onDelete}>
                <Trash2 className='h-4 w-4 mr-2' />
                Delete Post
              </Button>
            </footer>
          )}
        </CardContent>
      </Card>
    </article>
  )
}
