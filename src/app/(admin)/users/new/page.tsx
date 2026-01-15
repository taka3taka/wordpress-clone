"use client"

import { useForm } from "react-hook-form"
import { useCreateUser } from "@/hooks/use-users"
import { Save } from "lucide-react"

export default function NewUserPage() {
  const createUser = useCreateUser()
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = (data: any) => {
    createUser.mutate(data)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">新規ユーザー</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="bg-white rounded-lg shadow p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium mb-1">
              ユーザー名 *
            </label>
            <input
              {...register("username", { required: true })}
              className="w-full px-3 py-2 border rounded-lg"
              placeholder="username"
            />
            {errors.username && (
              <p className="text-sm text-red-600 mt-1">ユーザー名は必須です</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              メールアドレス *
            </label>
            <input
              type="email"
              {...register("email", { required: true })}
              className="w-full px-3 py-2 border rounded-lg"
              placeholder="user@example.com"
            />
            {errors.email && (
              <p className="text-sm text-red-600 mt-1">メールアドレスは必須です</p>
            )}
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
              パスワード *
            </label>
            <input
              type="password"
              {...register("password", { required: true, minLength: 8 })}
              className="w-full px-3 py-2 border rounded-lg"
              placeholder="8文字以上"
            />
            {errors.password && (
              <p className="text-sm text-red-600 mt-1">
                パスワードは8文字以上で入力してください
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              権限 *
            </label>
            <select
              {...register("role", { required: true })}
              className="w-full px-3 py-2 border rounded-lg"
            >
              <option value="SUBSCRIBER">購読者</option>
              <option value="AUTHOR">投稿者</option>
              <option value="EDITOR">編集者</option>
              <option value="ADMIN">管理者</option>
            </select>
          </div>

          {createUser.isError && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
              {(createUser.error as Error).message}
            </div>
          )}

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={createUser.isPending}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {createUser.isPending ? "作成中..." : "作成"}
            </button>
            <a
              href="/users"
              className="px-4 py-2 border rounded-lg hover:bg-gray-50"
            >
              キャンセル
            </a>
          </div>
        </div>
      </form>
    </div>
  )
}
