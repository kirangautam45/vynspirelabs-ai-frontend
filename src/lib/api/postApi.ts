import apiClient from './client';
import { Post, CreatePostData, UpdatePostData, Author } from '@/types/post';

export async function fetchAllPosts(): Promise<Post[]> {
  const { data } = await apiClient.get<Post[]>('/posts');
  return data;
}

export async function fetchAllAuthors(): Promise<Author[]> {
  const { data } = await apiClient.get<Author[]>('/users');
  return data;
}

export async function fetchPostById(id: number): Promise<Post> {
  const { data } = await apiClient.get<Post>(`/posts/${id}`);
  return data;
}

export async function fetchPostsByUser(userId: number): Promise<Post[]> {
  const { data } = await apiClient.get<Post[]>(`/posts?userId=${userId}`);
  return data;
}

export async function createPost(
  data: CreatePostData,
  userId: number
): Promise<Post> {
  const { data: newPost } = await apiClient.post<Post>('/posts', {
    ...data,
    userId,
  });
  return newPost;
}

export async function updatePost(
  id: number,
  data: UpdatePostData
): Promise<Post> {
  const { data: updatedPost } = await apiClient.patch<Post>(`/posts/${id}`, data);
  return updatedPost;
}

export async function deletePost(id: number): Promise<void> {
  await apiClient.delete(`/posts/${id}`);
}
