"use client"

import { useState, useEffect, use } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { usePost, useUpdatePost } from "@/hooks/use-posts"
import { useCategories, useTags } from "@/hooks/use-categories"
import { Save } from "lucide-react"

export default function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [content, setContent] = useState("")

  const { data: post, isLoading } = usePost(id)
  const { data: categoriesData } = useCategories()
  const { data: tagsData } = useTags()
  const updatePost = useUpdatePost(id)

  const { register, handleSubmit, setValue, formState: { errors } } = useForm()

  useEffect(() => {
    if (post) {
      setValue("title", post.title)
      setValue("slug", post.slug)
      setValue("excerpt", post.excerpt || "")
      setValue("status", post.status)
      setContent(post.content)
      
      const categoryIds = post.categories?.map((c: any) => c.category.id) || []
      const tagIds = post.tags?.map((t: any) => t.tag.id) || []
      setValue("categoryIds", categoryIds)
      setValue("tagIds", tagIds)
    }
  }, [post, setValue])

  const onSubmit = (data: any) => {
    updatePost.mutate({
      ...data,
      content,
    })
  }

  if (isLoading) {
    return <div className="text-center py-8">読み込み中...</div>
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">投稿編集</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">タイトル *</label>
                  <input
                    {...register("title", { required: true })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                  {errors.title && <p className="text-sm text-red-600 mt-1">タイトルは必須です</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">スラッグ *</label>
                  <input
                    {...register("slug", { required: true })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <label className="block text-sm font-medium mb-2">本文</label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={15}
                className="w-full px-3 py-2 border rounded-lg font-mono text-sm"
              />
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <label className="block text-sm font-medium mb-2">抜粋</label>
              <textarea
                {...register("excerpt")}
                rows={3}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold mb-4">公開設定</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">ステータス</label>
                  <select
                    {...register("status")}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option value="DRAFT">下書き</option>
                    <option value="PUBLISHED">公開</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={updatePost.isPending}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  {updatePost.isPending ? "保存中..." : "更新"}
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold mb-4">カテゴリー</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {categoriesData?.map((category: any) => (
                  <label key={category.id} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      value={category.id}
                      {...register("categoryIds")}
                      className="rounded"
                    />
                    <span className="text-sm">{category.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold mb-4">タグ</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {tagsData?.map((tag: any) => (
                  <label key={tag.id} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      value={tag.id}
                      {...register("tagIds")}
                      className="rounded"
                    />
                    <span className="text-sm">{tag.name}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
