"use client"

import { useQuery } from "@tanstack/react-query"
import Link from "next/link"
import { useState } from "react"
import { Clock } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { ja } from "date-fns/locale"

export default function ArticleListPage() {
  const [page, setPage] = useState(1)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  // カテゴリー取得
  const { data: categoriesData } = useQuery({
    queryKey: ["public-categories"],
    queryFn: async () => {
      const response = await fetch("/api/public/categories")
      if (!response.ok) throw new Error("Failed to fetch categories")
      const data = await response.json()
      return data.categories
    },
  })

  // 記事取得
  const { data, isLoading } = useQuery({
    queryKey: ["public-posts", page, selectedCategory],
    queryFn: async () => {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: "9",
      })
      if (selectedCategory) {
        params.set("category", selectedCategory)
      }
      const response = await fetch(`/api/public/posts?${params}`)
      if (!response.ok) throw new Error("Failed to fetch posts")
      return response.json()
    },
  })

  const posts = data?.posts || []
  const pagination = data?.pagination
  const categories = categoriesData || []

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* タイトルとサブタイトル */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 tracking-tight">Knowledge</h1>
        <p className="mt-2 text-slate-500">ナレッジ・記事一覧</p>
      </div>

      {/* カテゴリータブ */}
      <div className="mb-8 border-b border-slate-200">
        <nav className="flex gap-1 overflow-x-auto pb-px">
          <button
            onClick={() => {
              setSelectedCategory(null)
              setPage(1)
            }}
            className={`px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors relative ${
              selectedCategory === null
                ? "text-slate-900"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            すべて
            {selectedCategory === null && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-900" />
            )}
          </button>
          {categories.map((category: any) => (
            <button
              key={category.id}
              onClick={() => {
                setSelectedCategory(category.slug)
                setPage(1)
              }}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors relative ${
                selectedCategory === category.slug
                  ? "text-slate-900"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {category.name}
              {selectedCategory === category.slug && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-900" />
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* 記事カード一覧 */}
      {isLoading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900"></div>
          <p className="mt-4 text-slate-600">読み込み中...</p>
        </div>
      ) : posts.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <p className="text-slate-500">公開されている記事はありません</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post: any) => (
            <Link
              key={post.id}
              href={`/article/${post.slug}`}
              className="group block bg-white rounded-lg overflow-hidden border border-slate-200 hover:shadow-lg hover:border-slate-300 transition-all"
            >
              {/* サムネイル */}
              <div className="aspect-video bg-slate-100 overflow-hidden">
                {post.featuredImage ? (
                  <img
                    src={post.featuredImage.thumbnailUrl || post.featuredImage.url}
                    alt={post.featuredImage.altText || post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
                    <span className="text-slate-400 text-4xl font-bold">
                      {post.title.charAt(0)}
                    </span>
                  </div>
                )}
              </div>

              {/* コンテンツ */}
              <div className="p-4">
                <h2 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1 mb-2">
                  {post.title}
                </h2>
                {post.excerpt && (
                  <p className="text-sm text-slate-600 line-clamp-2 mb-3">
                    {post.excerpt}
                  </p>
                )}

                {/* タグ */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {post.tags?.slice(0, 2).map((pt: any) => (
                    <span
                      key={pt.tag.id}
                      className="px-2 py-1 text-xs bg-slate-100 text-slate-600 rounded"
                    >
                      {pt.tag.name}
                    </span>
                  ))}
                </div>

                {/* フッター */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="w-3 h-3" />
                    <span>
                      {formatDistanceToNow(new Date(post.publishedAt), {
                        addSuffix: false,
                        locale: ja,
                      })}
                    </span>
                  </div>
                  {post.categories?.[0] && (
                    <span className="px-3 py-1 text-xs font-medium text-blue-600 border border-blue-600 rounded-full">
                      {post.categories[0].category.name}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* ページネーション */}
      {pagination && pagination.totalPages > 1 && (
        <div className="mt-10 flex justify-center gap-2">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className="px-4 py-2 border border-slate-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
          >
            前へ
          </button>
          <div className="flex items-center gap-1">
            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(
              (pageNum) => (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={`w-10 h-10 rounded-lg transition-colors ${
                    page === pageNum
                      ? "bg-slate-900 text-white"
                      : "hover:bg-slate-100"
                  }`}
                >
                  {pageNum}
                </button>
              )
            )}
          </div>
          <button
            onClick={() => setPage(page + 1)}
            disabled={page === pagination.totalPages}
            className="px-4 py-2 border border-slate-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
          >
            次へ
          </button>
        </div>
      )}
    </div>
  )
}
