import { PostSkeleton } from '@/components/posts'

export default function PostsLoading() {
  return (
    <div className='space-y-6'>
      <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
        <div>
          <div className='h-9 w-32 bg-muted rounded animate-pulse' />
          <div className='h-5 w-48 bg-muted rounded mt-1 animate-pulse' />
        </div>
        <div className='h-10 w-28 bg-muted rounded animate-pulse' />
      </div>
      <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
        {Array.from({ length: 6 }).map((_, i) => (
          <PostSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}
