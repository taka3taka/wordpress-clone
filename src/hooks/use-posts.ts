import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"

interface PostFilters {
  page?: number
  limit?: number
  status?: string
  search?: string
}

interface CreatePostData {
  title: string
  slug: string
  content: string
  excerpt?: string
  status: "DRAFT" | "PUBLISHED" | "SCHEDULED"
  categoryIds?: string[]
  tagIds?: string[]
  featuredImageId?: string
  publishedAt?: string
}

export function usePosts(filters: PostFilters = {}) {
  return useQuery({
    queryKey: ["posts", filters],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (filters.page) params.append("page", filters.page.toString())
      if (filters.limit) params.append("limit", filters.limit.toString())
      if (filters.status) params.append("status", filters.status)
      if (filters.search) params.append("search", filters.search)

      const res = await fetch(`/api/posts?${params}`)
      if (!res.ok) throw new Error("Failed to fetch posts")
      return res.json()
    },
  })
}

export function usePost(id: string) {
  return useQuery({
    queryKey: ["posts", id],
    queryFn: async () => {
      const res = await fetch(`/api/posts/${id}`)
      if (!res.ok) throw new Error("Failed to fetch post")
      return res.json()
    },
    enabled: !!id,
  })
}

export function useCreatePost() {
  const queryClient = useQueryClient()
  const router = useRouter()

  return useMutation({
    mutationFn: async (data: CreatePostData) => {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error("Failed to create post")
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] })
      router.push("/posts")
    },
  })
}

export function useUpdatePost(id: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: Partial<CreatePostData>) => {
      const res = await fetch(`/api/posts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error("Failed to update post")
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts", id] })
      queryClient.invalidateQueries({ queryKey: ["posts"] })
    },
  })
}

export function useDeletePost() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/posts/${id}`, {
        method: "DELETE",
      })
      if (!res.ok) throw new Error("Failed to delete post")
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] })
    },
  })
}
