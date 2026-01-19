'use client'

import { useCallback } from 'react'
import { usePostStore, useFilteredPosts } from '@/store/postStore'
import { CreatePostData, UpdatePostData } from '@/types/post'

export function usePosts() {
  const {
    posts: allPosts,
    authors,
    selectedPost,
    isLoading,
    error,
    searchQuery,
    selectedAuthorId,
    currentPage,
    fetchPosts,
    fetchPostById,
    createPost,
    updatePost,
    deletePost,
    setSearchQuery,
    setSelectedAuthorId,
    setCurrentPage,
    clearError,
    clearSelectedPost,
  } = usePostStore()

  const {
    posts: paginatedPosts,
    totalPosts,
    hasMore,
  } = useFilteredPosts()

  const loadPosts = useCallback(async () => {
    await fetchPosts()
  }, [fetchPosts])

  const loadPost = useCallback(
    async (id: number) => {
      return await fetchPostById(id)
    },
    [fetchPostById]
  )

  const create = useCallback(
    async (data: CreatePostData) => {
      return await createPost(data)
    },
    [createPost]
  )

  const update = useCallback(
    async (id: number, data: UpdatePostData) => {
      await updatePost(id, data)
    },
    [updatePost]
  )

  const remove = useCallback(
    async (id: number) => {
      await deletePost(id)
    },
    [deletePost]
  )

  const search = useCallback(
    (query: string) => {
      setSearchQuery(query)
    },
    [setSearchQuery]
  )

  const filterByAuthor = useCallback(
    (authorId: number | null) => {
      setSelectedAuthorId(authorId)
    },
    [setSelectedAuthorId]
  )

  const loadMore = useCallback(() => {
    if (hasMore) {
      setCurrentPage(currentPage + 1)
    }
  }, [hasMore, currentPage, setCurrentPage])

  return {
    posts: paginatedPosts,
    allPosts,
    authors,
    selectedPost,
    isLoading,
    error,
    searchQuery,
    selectedAuthorId,
    currentPage,
    totalPosts,
    hasMore,
    loadPosts,
    loadPost,
    create,
    update,
    remove,
    search,
    filterByAuthor,
    loadMore,
    clearError,
    clearSelectedPost,
  }
}
