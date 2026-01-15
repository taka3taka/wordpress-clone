"use client"

import { useState } from "react"
import { useCategories, useCreateCategory } from "@/hooks/use-categories"
import { useForm } from "react-hook-form"
import { Plus } from "lucide-react"

export default function CategoriesPage() {
  const [showForm, setShowForm] = useState(false)
  const { data: categories, isLoading } = useCategories()
  const createCategory = useCreateCategory()

  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  const onSubmit = (data: any) => {
    createCategory.mutate(data, {
      onSuccess: () => {
        reset()
        setShowForm(false)
      },
    })
  }

  if (isLoading) {
    return <div className="text-center py-8">読み込み中...</div>
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">カテゴリー</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          新規カテゴリー
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {showForm && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">新しいカテゴリー</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">名前 *</label>
                <input
                  {...register("name", { required: true })}
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="カテゴリー名"
                />
                {errors.name && (
                  <p className="text-sm text-red-600 mt-1">名前は必須です</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">スラッグ *</label>
                <input
                  {...register("slug", { required: true })}
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="category-slug"
                />
                {errors.slug && (
                  <p className="text-sm text-red-600 mt-1">スラッグは必須です</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">説明</label>
                <textarea
                  {...register("description")}
                  rows={3}
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="カテゴリーの説明（任意）"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={createCategory.isPending}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                  {createCategory.isPending ? "作成中..." : "作成"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                >
                  キャンセル
                </button>
              </div>
            </form>
          </div>
        )}

        <div className={showForm ? "lg:col-span-2" : "lg:col-span-3"}>
          <div className="bg-white rounded-lg shadow">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      名前
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      スラッグ
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      説明
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      投稿数
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {categories?.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-6 py-4 text-center text-gray-500">
                        カテゴリーがありません
                      </td>
                    </tr>
                  ) : (
                    categories?.map((category: any) => (
                      <tr key={category.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            {category.name}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">{category.slug}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-500">
                            {category.description || "-"}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">
                            {category._count?.posts || 0}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
