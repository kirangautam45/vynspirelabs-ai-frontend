'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { PlusCircle, FileText, TrendingUp } from 'lucide-react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
} from '@/components/ui'
import { PostList } from '@/components/posts'
import { usePosts } from '@/hooks/usePosts'
import { useAuthStore } from '@/store/authStore'
import toast from 'react-hot-toast'
import { ConfirmModal } from '@/components/ui/Modal'

export default function DashboardClient() {
  const user = useAuthStore((state) => state.user)
  const { allPosts, isLoading, loadPosts, remove } = usePosts()
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    loadPosts()
  }, [loadPosts])

  const userPosts = allPosts.filter((p) => p.userId === user?.id)
  const recentPosts = userPosts.slice(0, 3)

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
    <div className='space-y-8'>
      <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
        <div>
          <h1 className='text-3xl font-bold'>Welcome back, {user?.name}!</h1>
          <p className='text-muted-foreground mt-1'>
            Here&apos;s what&apos;s happening with your blog
          </p>
        </div>
        <Link href='/posts/create'>
          <Button>
            <PlusCircle className='h-4 w-4 mr-2' />
            New Post
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className='grid gap-4 md:grid-cols-3'>
        <Card>
          <CardHeader className='flex flex-row items-center justify-between pb-2'>
            <CardTitle className='text-sm font-medium text-muted-foreground'>
              Your Posts
            </CardTitle>
            <FileText className='h-4 w-4 text-muted-foreground' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>{userPosts.length}</div>
            <p className='text-xs text-muted-foreground'>
              {userPosts.filter((p) => p.isLocal).length} created locally
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between pb-2'>
            <CardTitle className='text-sm font-medium text-muted-foreground'>
              Total Posts
            </CardTitle>
            <TrendingUp className='h-4 w-4 text-muted-foreground' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>{allPosts.length}</div>
            <p className='text-xs text-muted-foreground'>From all users</p>
          </CardContent>
        </Card>

        <Card className='bg-primary text-primary-foreground'>
          <CardHeader className='flex flex-row items-center justify-between pb-2'>
            <CardTitle className='text-sm font-medium opacity-90'>
              Quick Action
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Link href='/posts/create'>
              <Button variant='secondary' className='w-full'>
                <PlusCircle className='h-4 w-4 mr-2' />
                Create New Post
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent Posts */}
      <div>
        <div className='flex items-center justify-between mb-4'>
          <h2 className='text-xl font-semibold'>Your Recent Posts</h2>
          <Link href='/posts' className='text-sm text-primary hover:underline'>
            View all posts
          </Link>
        </div>
        <PostList
          posts={recentPosts}
          isLoading={isLoading}
          onDelete={(id) => setDeleteId(id)}
          emptyMessage="You haven't created any posts yet"
        />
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
