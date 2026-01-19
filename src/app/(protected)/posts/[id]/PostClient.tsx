'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { PostDetail, PostDetailSkeleton } from '@/components/posts'
import { Alert } from '@/components/ui'
import { ConfirmModal } from '@/components/ui/Modal'
import { usePosts } from '@/hooks/usePosts'
import toast from 'react-hot-toast'

export default function PostClient() {
  const params = useParams()
  const router = useRouter()
  const id = Number(params.id)

  const {
    selectedPost,
    isLoading,
    error,
    loadPost,
    remove,
    clearSelectedPost,
  } = usePosts()
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (id) {
      loadPost(id)
    }
    return () => {
      clearSelectedPost()
    }
  }, [id, loadPost, clearSelectedPost])

  const handleDelete = async () => {
    setIsDeleting(true)
    try {
      await remove(id)
      toast.success('Post deleted successfully')
      router.push('/posts')
    } catch {
      toast.error('Failed to delete post')
    } finally {
      setIsDeleting(false)
      setShowDeleteModal(false)
    }
  }

  if (isLoading) {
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

  return (
    <>
      <PostDetail
        post={selectedPost}
        onDelete={() => setShowDeleteModal(true)}
      />

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title='Delete Post'
        message='Are you sure you want to delete this post? This action cannot be undone.'
        confirmText='Delete'
        isLoading={isDeleting}
        variant='danger'
      />
    </>
  )
}
