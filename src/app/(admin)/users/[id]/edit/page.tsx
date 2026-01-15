"use client"

import { useEffect, use } from "react"
import { useForm } from "react-hook-form"
import { useUser, useUpdateUser } from "@/hooks/use-users"
import { Save } from "lucide-react"
import { useRouter } from "next/navigation"

export default function EditUserPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { data: user, isLoading } = useUser(id)
  const updateUser = useUpdateUser(id)
  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  useEffect(() => {
    if (user) {
      reset({
        displayName: user.displayName,
        bio: user.bio || "",
        role: user.role,
        status: user.status,
      })
    }
  }, [user, reset])

  const onSubmit = (data: any) => {
    updateUser.mutate(data, {
      onSuccess: () => {
        router.push("/users")
      },
    })
  }

  if (isLoading) {
    return <div className="text-center py-8">読み込み中...</div>
  }

  if (!user) {
    return <div className="text-center py-8">ユーザーが見つかりません</div>
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">ユーザー編集</h1>
        <p className="text-gray-600 mt-1">@{user.username}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="bg-white rounded-lg shadow p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium mb-1">
              ユーザー名
            </label>
            <input
              value={user.username}
              disabled
              className="w-full px-3 py-2 border rounded-lg bg-gray-100"
            />
            <p className="text-xs text-gray-500 mt-1">ユーザー名は変更できません</p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              メールアドレス
            </label>
            <input
              value={user.email}
              disabled
              className="w-full px-3 py-2 border rounded-lg bg-gray-100"
            />
            <p className="text-xs text-gray-500 mt-1">メールアドレスは変更できません</p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              表示名
            </label>
            <input
              {...register("displayName")}
              className="w-full px-3 py-2 border rounded-lg"
              placeholder="表示名"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              自己紹介
            </label>
            <textarea
              {...register("bio")}
              rows={4}
              className="w-full px-3 py-2 border rounded-lg"
              placeholder="自己紹介を入力..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              新しいパスワード
            </label>
            <input
              type="password"
              {...register("password", { minLength: 8 })}
              className="w-full px-3 py-2 border rounded-lg"
              placeholder="変更する場合のみ入力（8文字以上）"
            />
            {errors.password && (
              <p className="text-sm text-red-600 mt-1">
                パスワードは8文字以上で入力してください
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              権限
            </label>
            <select
              {...register("role")}
              className="w-full px-3 py-2 border rounded-lg"
            >
              <option value="SUBSCRIBER">購読者</option>
              <option value="AUTHOR">投稿者</option>
              <option value="EDITOR">編集者</option>
              <option value="ADMIN">管理者</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              ステータス
            </label>
            <select
              {...register("status")}
              className="w-full px-3 py-2 border rounded-lg"
            >
              <option value="active">有効</option>
              <option value="inactive">無効</option>
            </select>
          </div>

          {updateUser.isError && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
              {(updateUser.error as Error).message}
            </div>
          )}

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={updateUser.isPending}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {updateUser.isPending ? "更新中..." : "更新"}
            </button>
            <button
              type="button"
              onClick={() => router.push("/users")}
              className="px-4 py-2 border rounded-lg hover:bg-gray-50"
            >
              キャンセル
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
