import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"

// コメント一覧取得
export function useComments(filters?: {
  status?: string
  postId?: string
  page?: number
}) {
  return useQuery({
    queryKey: ["comments", filters],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (filters?.status) params.append("status", filters.status)
      if (filters?.postId) params.append("postId", filters.postId)
      if (filters?.page) params.append("page", String(filters.page))

      const response = await fetch(`/api/comments?${params}`)
      if (!response.ok) throw new Error("Failed to fetch comments")
      return response.json()
    },
  })
}

// コメント更新
export function useUpdateComment(id: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: { status?: string; content?: string }) => {
      const response = await fetch(`/api/comments/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error("Failed to update comment")
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments"] })
    },
  })
}

// コメント削除
export function useDeleteComment() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/comments/${id}`, {
        method: "DELETE",
      })
      if (!response.ok) throw new Error("Failed to delete comment")
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments"] })
    },
  })
}
