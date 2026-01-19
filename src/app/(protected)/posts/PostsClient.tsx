'use client'

import { useEffect, useState, useCallback } from 'react'
import Link from 'next/link'
import { PlusCircle, Search, X, Users } from 'lucide-react'
import { Button, Input } from '@/components/ui'
import { PostList } from '@/components/posts'
import { ConfirmModal } from '@/components/ui/Modal'
import { usePosts } from '@/hooks/usePosts'
import { useDebouncedCallback } from '@/hooks/useDebounce'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll'
import toast from 'react-hot-toast'

export default function PostsClient() {
  const {
    posts,
    authors,
    isLoading,
    searchQuery,
    selectedAuthorId,
    hasMore,
    loadPosts,
    search,
    filterByAuthor,
    loadMore,
    remove,
  } = usePosts()

  const [isLoadingMore, setIsLoadingMore] = useState(false)

  const handleLoadMore = useCallback(() => {
    if (isLoadingMore) return
    setIsLoadingMore(true)
    setTimeout(() => {
      loadMore()
      setIsLoadingMore(false)
    }, 3000)
  }, [loadMore, isLoadingMore])

  const { loadMoreRef } = useInfiniteScroll({
    hasMore,
    isLoading: isLoading || isLoadingMore,
    onLoadMore: handleLoadMore,
  })

  const [localSearch, setLocalSearch] = useState(searchQuery)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const debouncedSearch = useDebouncedCallback((value: string) => {
    search(value)
  }, 300)

  useEffect(() => {
    loadPosts()
  }, [loadPosts])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setLocalSearch(value)
    debouncedSearch(value)
  }

  const clearSearch = () => {
    setLocalSearch('')
    search('')
  }

  const handleDelete = async () => {
    if (!deleteId) return
    setIsDeleting(true)
    try {
      await remove(deleteId)
      toast.success('Post deleted successfully')
    } catch {
      toast.error('Failed to delete post')
    } finally {
      setIsDeleting(false)
      setDeleteId(null)
    }
  }

  return (
    <div className='space-y-6'>
      <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
        <div>
          <h1 className='text-3xl font-bold'>All Posts</h1>
          <p className='text-muted-foreground mt-1'>
            Browse and manage all blog posts
          </p>
        </div>
        <Link href='/posts/create'>
          <Button>
            <PlusCircle className='h-4 w-4 mr-2' />
            New Post
          </Button>
        </Link>
      </div>

      {/* Search and Filter */}
      <div className='flex flex-col sm:flex-row gap-4'>
        <div className='relative flex-1 max-w-md'>
          <Search className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground' />
          <Input
            type='text'
            placeholder='Search posts...'
            value={localSearch}
            onChange={handleSearchChange}
            className='pl-9 pr-9'
          />
          {localSearch && (
            <button
              onClick={clearSearch}
              className='absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground'
              aria-label='Clear search'
            >
              <X className='h-4 w-4' />
            </button>
          )}
        </div>

        {/* Author Filter */}
        <div className='relative min-w-[200px]'>
          <Users className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none' />
          <select
            value={selectedAuthorId ?? ''}
            onChange={(e) =>
              filterByAuthor(e.target.value ? Number(e.target.value) : null)
            }
            className='w-full h-10 pl-9 pr-8 rounded-xl border border-border bg-background text-foreground text-sm appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all'
          >
            <option value=''>All Authors</option>
            {authors.map((author) => (
              <option key={author.id} value={author.id}>
                {author.name}
              </option>
            ))}
          </select>
          <div className='absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none'>
            <svg
              className='h-4 w-4 text-muted-foreground'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M19 9l-7 7-7-7'
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Posts List */}
      <PostList
        posts={posts}
        isLoading={isLoading}
        onDelete={(id) => setDeleteId(id)}
        emptyMessage={
          searchQuery || selectedAuthorId
            ? `No posts found${searchQuery ? ` for "${searchQuery}"` : ''}${selectedAuthorId ? ` by selected author` : ''}`
            : 'No posts available'
        }
      />

      {/* Infinite Scroll Trigger */}
      <div ref={loadMoreRef} className='flex justify-center py-8'>
        {(hasMore || isLoadingMore) && (
          <div className='flex flex-col items-center gap-3'>
            {isLoadingMore ? (
              <>
                <div className='flex items-center gap-3'>
                  <div className='h-2 w-2 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]' />
                  <div className='h-2 w-2 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]' />
                  <div className='h-2 w-2 rounded-full bg-primary animate-bounce' />
                </div>
                <span className='text-sm text-muted-foreground'>
                  Loading more posts...
                </span>
              </>
            ) : (
              <span className='text-sm text-muted-foreground'>
                Scroll for more
              </span>
            )}
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title='Delete Post'
        message='Are you sure you want to delete this post? This action cannot be undone.'
        confirmText='Delete'
        isLoading={isDeleting}
        variant='danger'
      />
    </div>
  )
}
