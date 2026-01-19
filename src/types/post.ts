export interface Post {
  id: number
  userId: number
  title: string
  body: string
  isLocal?: boolean
}

export interface Author {
  id: number
  name: string
  username: string
  email: string
}

export interface PostState {
  posts: Post[]
  authors: Author[]
  selectedPost: Post | null
  isLoading: boolean
  error: string | null
  searchQuery: string
  selectedAuthorId: number | null
  currentPage: number
  totalPosts: number
  postsPerPage: number
}

export interface CreatePostData {
  title: string
  body: string
}

export interface UpdatePostData {
  title?: string
  body?: string
}

export interface PostActions {
  fetchPosts: () => Promise<void>
  fetchPostById: (id: number) => Promise<Post | null>
  createPost: (data: CreatePostData) => Promise<Post>
  updatePost: (id: number, data: UpdatePostData) => Promise<void>
  deletePost: (id: number) => Promise<void>
  setSearchQuery: (query: string) => void
  setSelectedAuthorId: (authorId: number | null) => void
  setCurrentPage: (page: number) => void
  clearError: () => void
  clearSelectedPost: () => void
}
