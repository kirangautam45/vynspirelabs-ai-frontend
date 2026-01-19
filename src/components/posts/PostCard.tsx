'use client'

import Link from 'next/link'
import { Edit, Trash2, ArrowUpRight, User } from 'lucide-react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  Button,
} from '@/components/ui'
import { Post } from '@/types/post'
import { truncateText, stripHtml } from '@/lib/utils'
import { useAuthStore } from '@/store/authStore'
import { useAuthor } from '@/store/postStore'

interface PostCardProps {
  post: Post
  onDelete?: (id: number) => void
}

export function PostCard({ post, onDelete }: PostCardProps) {
  const user = useAuthStore((state) => state.user)
  const author = useAuthor(post.userId)
  const isOwner = user?.id === post.userId
  const plainBody = stripHtml(post.body)
  const authorName = author?.name || `User ${post.userId}`

  return (
    <Card hover className='flex flex-col h-full group'>
      <CardHeader className='flex-1'>
        <div className='flex items-start justify-between gap-2'>
          <Link href={`/posts/${post.id}`} className='flex-1'>
            <CardTitle className='group-hover:text-primary transition-colors line-clamp-2'>
              {post.title}
            </CardTitle>
          </Link>
          {post.isLocal && (
            <span className='shrink-0 text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded'>
              New
            </span>
          )}
        </div>
      </CardHeader>
      <CardContent className='space-y-3'>
        <p className='text-muted-foreground text-sm line-clamp-3 leading-relaxed'>
          {truncateText(plainBody, 150)}
        </p>
        <div className='flex items-center gap-1.5 text-xs text-muted-foreground'>
          <User className='h-3 w-3' />
          <span>{authorName}</span>
        </div>
      </CardContent>
      <CardFooter className='flex items-center justify-between gap-2 pt-4 border-t border-border/50'>
        <Link href={`/posts/${post.id}`}>
          <Button variant='ghost' size='sm' className='group/btn'>
            Read more
            <ArrowUpRight className='h-4 w-4 ml-1 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5' />
          </Button>
        </Link>
        {isOwner && (
          <div className='flex items-center gap-1'>
            <Link href={`/posts/${post.id}/edit`}>
              <Button
                variant='ghost'
                size='sm'
                aria-label='Edit post'
                className='h-9 w-9 p-0 rounded-xl'
              >
                <Edit className='h-4 w-4' />
              </Button>
            </Link>
            <Button
              variant='ghost'
              size='sm'
              onClick={() => onDelete?.(post.id)}
              aria-label='Delete post'
              className='h-9 w-9 p-0 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10'
            >
              <Trash2 className='h-4 w-4' />
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  )
}
