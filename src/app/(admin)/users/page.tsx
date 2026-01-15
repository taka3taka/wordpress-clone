"use client"

import { useState } from "react"
import { useUsers, useDeleteUser } from "@/hooks/use-users"
import { format } from "date-fns"
import { Plus, Trash2, Edit, Users as UsersIcon } from "lucide-react"
import Link from "next/link"

export default function UsersPage() {
  const [roleFilter, setRoleFilter] = useState<string>("all")
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)

  const filters: any = { page }
  if (roleFilter !== "all") filters.role = roleFilter
  if (search) filters.search = search

  const { data, isLoading } = useUsers(filters)
  const deleteUser = useDeleteUser()

  const handleDelete = (id: string) => {
    if (confirm("このユーザーを削除しますか？")) {
      deleteUser.mutate(id)
    }
  }

  if (isLoading) {
    return <div className="text-center py-8">読み込み中...</div>
  }

  const users = data?.users || []
  const pagination = data?.pagination

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">ユーザー管理</h1>
        <Link
          href="/users/new"
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          新規ユーザー
        </Link>
      </div>

      {/* 検索とフィルター */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex gap-4 mb-4">
          <input
            type="text"
            placeholder="ユーザー名、メールで検索..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-lg"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setRoleFilter("all")}
            className={`px-4 py-2 rounded-lg ${
              roleFilter === "all"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            すべて
          </button>
          <button
            onClick={() => setRoleFilter("ADMIN")}
            className={`px-4 py-2 rounded-lg ${
              roleFilter === "ADMIN"
                ? "bg-purple-600 text-white"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            管理者
          </button>
          <button
            onClick={() => setRoleFilter("EDITOR")}
            className={`px-4 py-2 rounded-lg ${
              roleFilter === "EDITOR"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            編集者
          </button>
          <button
            onClick={() => setRoleFilter("AUTHOR")}
            className={`px-4 py-2 rounded-lg ${
              roleFilter === "AUTHOR"
                ? "bg-green-600 text-white"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            投稿者
          </button>
          <button
            onClick={() => setRoleFilter("SUBSCRIBER")}
            className={`px-4 py-2 rounded-lg ${
              roleFilter === "SUBSCRIBER"
                ? "bg-gray-600 text-white"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            購読者
          </button>
        </div>
      </div>

      {/* ユーザー一覧 */}
      <div className="bg-white rounded-lg shadow">
        {users.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <UsersIcon className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p>ユーザーが見つかりません</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    ユーザー
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    メール
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    権限
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    投稿数
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    登録日
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.map((user: any) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="font-medium text-gray-900">
                          {user.displayName}
                        </div>
                        <div className="text-sm text-gray-500">@{user.username}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{user.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 text-xs rounded ${
                          user.role === "ADMIN"
                            ? "bg-purple-100 text-purple-800"
                            : user.role === "EDITOR"
                            ? "bg-blue-100 text-blue-800"
                            : user.role === "AUTHOR"
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {user._count.posts}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {format(new Date(user.createdAt), "yyyy/MM/dd")}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex gap-2">
                        <Link
                          href={`/users/${user.id}/edit`}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ページネーション */}
        {pagination && pagination.totalPages > 1 && (
          <div className="p-4 border-t flex justify-center gap-2">
            <button
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
              className="px-4 py-2 border rounded-lg disabled:opacity-50 hover:bg-gray-50"
            >
              前へ
            </button>
            <span className="px-4 py-2">
              {page} / {pagination.totalPages}
            </span>
            <button
              onClick={() => setPage(page + 1)}
              disabled={page === pagination.totalPages}
              className="px-4 py-2 border rounded-lg disabled:opacity-50 hover:bg-gray-50"
            >
              次へ
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
