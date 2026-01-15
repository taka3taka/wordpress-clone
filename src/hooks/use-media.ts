import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"

export function useMedia(filters = {}) {
  return useQuery({
    queryKey: ["media", filters],
    queryFn: async () => {
      const res = await fetch("/api/media")
      if (!res.ok) throw new Error("Failed to fetch media")
      return res.json()
    },
  })
}

export function useUploadMedia() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (formData: FormData) => {
      const res = await fetch("/api/media/upload", {
        method: "POST",
        body: formData,
      })
      if (!res.ok) throw new Error("Failed to upload media")
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["media"] })
    },
  })
}

export function useDeleteMedia() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/media/${id}`, {
        method: "DELETE",
      })
      if (!res.ok) throw new Error("Failed to delete media")
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["media"] })
    },
  })
}
