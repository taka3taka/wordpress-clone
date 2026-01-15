"use client"

import { useState } from "react"
import { useComments, useUpdateComment, useDeleteComment } from "@/hooks/use-comments"
import { format } from "date-fns"
import { Check, X, Trash2, MessageSquare } from "lucide-react"

export default function CommentsPage() {
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [page, setPage] = useState(1)

  const filters = statusFilter === "all" ? { page } : { status: statusFilter, page }
  const { data, isLoading } = useComments(filters)
  const deleteComment = useDeleteComment()

  const handleStatusChange = (id: string, status: string) => {
    const updateComment = useUpdateComment(id)
    updateComment.mutate({ status })
  }

  const handleDelete = (id: string) => {
    if (confirm("このコメントを削除しますか？")) {
      deleteComment.mutate(id)
    }
  }

  if (isLoading) {
    return <div className="text-center py-8">読み込み中...</div>
  }

  const comments = data?.comments || []
  const pagination = data?.pagination

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">コメント管理</h1>
      </div>

      {/* フィルター */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex gap-2">
          <button
            onClick={() => setStatusFilter("all")}
            className={`px-4 py-2 rounded-lg ${
              statusFilter === "all"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            すべて ({pagination?.total || 0})
          </button>
          <button
            onClick={() => setStatusFilter("PENDING")}
            className={`px-4 py-2 rounded-lg ${
              statusFilter === "PENDING"
                ? "bg-yellow-600 text-white"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            承認待ち
          </button>
          <button
            onClick={() => setStatusFilter("APPROVED")}
            className={`px-4 py-2 rounded-lg ${
              statusFilter === "APPROVED"
                ? "bg-green-600 text-white"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            承認済み
          </button>
          <button
            onClick={() => setStatusFilter("SPAM")}
            className={`px-4 py-2 rounded-lg ${
              statusFilter === "SPAM"
                ? "bg-red-600 text-white"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            スパム
          </button>
        </div>
      </div>

      {/* コメント一覧 */}
      <div className="bg-white rounded-lg shadow">
        {comments.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p>コメントがありません</p>
          </div>
        ) : (
          <div className="divide-y">
            {comments.map((comment: any) => (
              <div key={comment.id} className="p-6 hover:bg-gray-50">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold">{comment.authorName}</span>
                      <span className="text-sm text-gray-500">{comment.authorEmail}</span>
                      {comment.status === "PENDING" && (
                        <span className="px-2 py-0.5 bg-yellow-100 text-yellow-800 text-xs rounded">
                          承認待ち
                        </span>
                      )}
                      {comment.status === "SPAM" && (
                        <span className="px-2 py-0.5 bg-red-100 text-red-800 text-xs rounded">
                          スパム
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-gray-500 mb-2">
                      投稿: <a href={`/posts/${comment.post.slug}`} className="text-blue-600 hover:underline">{comment.post.title}</a>
                      {" • "}
                      {format(new Date(comment.createdAt), "yyyy/MM/dd HH:mm")}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {comment.status !== "APPROVED" && (
                      <button
                        onClick={() => handleStatusChange(comment.id, "APPROVED")}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                        title="承認"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    )}
                    {comment.status !== "SPAM" && (
                      <button
                        onClick={() => handleStatusChange(comment.id, "SPAM")}
                        className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg"
                        title="スパム"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(comment.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                      title="削除"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-gray-700">{comment.content}</p>
              </div>
            ))}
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
