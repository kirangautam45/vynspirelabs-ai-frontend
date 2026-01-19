'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import {
  PostState,
  PostActions,
  Post,
  CreatePostData,
  UpdatePostData,
  Author,
} from '@/types/post'
import * as postApi from '@/lib/api/postApi'
import { useAuthStore } from './authStore'

type PostStore = PostState & PostActions

const POSTS_PER_PAGE = 12
const LOCAL_POST_ID_START = 1000

interface PersistedPostState {
  localPosts: Post[]
  deletedPostIds: number[]
  nextLocalId: number
}

export const usePostStore = create<PostStore & PersistedPostState>()(
  persist(
    (set, get) => ({
      posts: [],
      authors: [],
      selectedPost: null,
      isLoading: false,
      error: null,
      searchQuery: '',
      selectedAuthorId: null,
      currentPage: 1,
      totalPosts: 0,
      postsPerPage: POSTS_PER_PAGE,
      localPosts: [],
      deletedPostIds: [],
      nextLocalId: LOCAL_POST_ID_START,

      fetchPosts: async () => {
        set({ isLoading: true, error: null })
        try {
          // Fetch posts and authors in parallel
          const [apiPosts, authors] = await Promise.all([
            postApi.fetchAllPosts(),
            postApi.fetchAllAuthors(),
          ])

          const { localPosts, deletedPostIds } = get()

          // Filter out deleted posts
          const filteredApiPosts = apiPosts.filter(
            (p) => !deletedPostIds.includes(p.id),
          )

          const allPosts = [...localPosts, ...filteredApiPosts]

          set({
            posts: allPosts,
            authors,
            totalPosts: allPosts.length,
            isLoading: false,
          })
        } catch (error) {
          set({
            error:
              error instanceof Error ? error.message : 'Failed to fetch posts',
            isLoading: false,
          })
        }
      },

      fetchPostById: async (id: number) => {
        set({ isLoading: true, error: null })
        try {
          const { localPosts, deletedPostIds } = get()

          if (deletedPostIds.includes(id)) {
            set({ selectedPost: null, isLoading: false })
            return null
          }

          // Check local posts first
          const localPost = localPosts.find((p) => p.id === id)
          if (localPost) {
            set({ selectedPost: localPost, isLoading: false })
            return localPost
          }

          const post = await postApi.fetchPostById(id)
          set({ selectedPost: post, isLoading: false })
          return post
        } catch (error) {
          set({
            error:
              error instanceof Error ? error.message : 'Failed to fetch post',
            isLoading: false,
            selectedPost: null,
          })
          return null
        }
      },

      createPost: async (data: CreatePostData) => {
        set({ isLoading: true, error: null })
        try {
          const user = useAuthStore.getState().user
          if (!user) throw new Error('User not authenticated')

          // Create post via API (JSONPlaceholder returns it with id: 101)
          await postApi.createPost(data, user.id)

          // Store locally with our own ID since JSONPlaceholder doesn't persist
          const { nextLocalId, localPosts, posts } = get()
          const newPost: Post = {
            id: nextLocalId,
            userId: user.id,
            title: data.title,
            body: data.body,
            isLocal: true,
          }

          const updatedLocalPosts = [newPost, ...localPosts]
          const updatedPosts = [newPost, ...posts]

          set({
            localPosts: updatedLocalPosts,
            posts: updatedPosts,
            totalPosts: updatedPosts.length,
            nextLocalId: nextLocalId + 1,
            isLoading: false,
          })

          return newPost
        } catch (error) {
          set({
            error:
              error instanceof Error ? error.message : 'Failed to create post',
            isLoading: false,
          })
          throw error
        }
      },

      updatePost: async (id: number, data: UpdatePostData) => {
        set({ isLoading: true, error: null })
        try {
          const { localPosts, posts } = get()
          const isLocalPost = localPosts.some((p) => p.id === id)

          if (!isLocalPost) {
            // Update via API for non-local posts
            await postApi.updatePost(id, data)
          }

          // Update in local state
          const updatePostInArray = (arr: Post[]) =>
            arr.map((p) => (p.id === id ? { ...p, ...data } : p))

          set({
            posts: updatePostInArray(posts),
            localPosts: updatePostInArray(localPosts),
            selectedPost:
              get().selectedPost?.id === id
                ? { ...get().selectedPost!, ...data }
                : get().selectedPost,
            isLoading: false,
          })
        } catch (error) {
          set({
            error:
              error instanceof Error ? error.message : 'Failed to update post',
            isLoading: false,
          })
          throw error
        }
      },

      deletePost: async (id: number) => {
        set({ isLoading: true, error: null })
        try {
          const { localPosts, posts, deletedPostIds } = get()
          const isLocalPost = localPosts.some((p) => p.id === id)

          if (!isLocalPost) {
            // Delete via API for non-local posts
            await postApi.deletePost(id)
            // Track deleted API posts
            set({ deletedPostIds: [...deletedPostIds, id] })
          }

          // Remove from local state
          const filterPost = (arr: Post[]) => arr.filter((p) => p.id !== id)
          const updatedPosts = filterPost(posts)

          set({
            posts: updatedPosts,
            localPosts: filterPost(localPosts),
            totalPosts: updatedPosts.length,
            selectedPost:
              get().selectedPost?.id === id ? null : get().selectedPost,
            isLoading: false,
          })
        } catch (error) {
          set({
            error:
              error instanceof Error ? error.message : 'Failed to delete post',
            isLoading: false,
          })
          throw error
        }
      },

      setSearchQuery: (query: string) => {
        set({ searchQuery: query, currentPage: 1 })
      },

      setSelectedAuthorId: (authorId: number | null) => {
        set({ selectedAuthorId: authorId, currentPage: 1 })
      },

      setCurrentPage: (page: number) => {
        set({ currentPage: page })
      },

      clearError: () => {
        set({ error: null })
      },

      clearSelectedPost: () => {
        set({ selectedPost: null })
      },
    }),
    {
      name: 'post-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        localPosts: state.localPosts,
        deletedPostIds: state.deletedPostIds,
        nextLocalId: state.nextLocalId,
      }),
    },
  ),
)

// Selectors
export function useFilteredPosts() {
  const { posts, searchQuery, selectedAuthorId, currentPage, postsPerPage } =
    usePostStore()

  let filtered = posts

  // Filter by author
  if (selectedAuthorId !== null) {
    filtered = filtered.filter((post) => post.userId === selectedAuthorId)
  }

  // Filter by search query
  if (searchQuery) {
    filtered = filtered.filter(
      (post) =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.body.toLowerCase().includes(searchQuery.toLowerCase()),
    )
  }

  const totalPages = Math.ceil(filtered.length / postsPerPage)
  const visiblePosts = filtered.slice(0, currentPage * postsPerPage)

  return {
    posts: visiblePosts,
    totalPosts: filtered.length,
    hasMore: currentPage < totalPages,
  }
}

// Get author by ID
export function useAuthor(userId: number): Author | undefined {
  const authors = usePostStore((state) => state.authors)
  return authors.find((a) => a.id === userId)
}
