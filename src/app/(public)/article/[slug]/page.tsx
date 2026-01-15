"use client"

import { useQuery } from "@tanstack/react-query"
import { use } from "react"
import Link from "next/link"
import { format } from "date-fns"
import { Calendar, User, Folder, Tag, ArrowLeft } from "lucide-react"

export default function ArticleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)

  const { data: post, isLoading } = useQuery({
    queryKey: ["public-post", slug],
    queryFn: async () => {
      const response = await fetch(`/api/public/posts/${slug}`)
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Post not found")
        }
        throw new Error("Failed to fetch post")
      }
      const data = await response.json()
      return data.post
    },
  })

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        <p className="mt-4 text-gray-600">読み込み中...</p>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">記事が見つかりません</h1>
          <p className="text-gray-600 mb-6">
            お探しの記事は削除されたか、URLが間違っている可能性があります。
          </p>
          <Link
            href="/article"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <ArrowLeft className="w-4 h-4" />
            記事一覧に戻る
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* 戻るリンク */}
      <Link
        href="/article"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        記事一覧に戻る
      </Link>

      <article className="bg-white rounded-lg shadow overflow-hidden">
        {/* アイキャッチ画像 */}
        {post.featuredImage && (
          <div className="w-full h-96">
            <img
              src={post.featuredImage.url}
              alt={post.featuredImage.altText || post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="p-8">
          {/* タイトル */}
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {post.title}
          </h1>

          {/* メタ情報 */}
          <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6 pb-6 border-b">
            <div className="flex items-center gap-2">
              {post.author.avatar && (
                <img
                  src={post.author.avatar}
                  alt={post.author.displayName}
                  className="w-8 h-8 rounded-full"
                />
              )}
              <div>
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  <span className="font-medium">{post.author.displayName}</span>
                </div>
                {post.author.bio && (
                  <p className="text-xs text-gray-500">{post.author.bio}</p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <time dateTime={post.publishedAt}>
                {format(new Date(post.publishedAt), "yyyy年MM月dd日")}
              </time>
            </div>
          </div>

          {/* カテゴリーとタグ */}
          <div className="flex flex-wrap gap-2 mb-6">
            {post.categories.map((pc: any) => (
              <Link
                key={pc.category.id}
                href={`/article?category=${pc.category.slug}`}
                className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm hover:bg-blue-200 transition-colors"
              >
                <Folder className="w-3 h-3" />
                {pc.category.name}
              </Link>
            ))}
            {post.tags.map((pt: any) => (
              <Link
                key={pt.tag.id}
                href={`/article?tag=${pt.tag.slug}`}
                className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
              >
                <Tag className="w-3 h-3" />
                {pt.tag.name}
              </Link>
            ))}
          </div>

          {/* 本文 */}
          <div
            className="prose prose-lg max-w-none mb-8"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* コメントセクション */}
          {post.comments && post.comments.length > 0 && (
            <div className="mt-12 pt-8 border-t">
              <h2 className="text-2xl font-bold mb-6">
                コメント ({post.comments.length})
              </h2>
              <div className="space-y-6">
                {post.comments.map((comment: any) => (
                  <div key={comment.id} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-start gap-3 mb-2">
                      {comment.user?.avatar && (
                        <img
                          src={comment.user.avatar}
                          alt={comment.authorName}
                          className="w-10 h-10 rounded-full"
                        />
                      )}
                      <div>
                        <div className="font-semibold">{comment.authorName}</div>
                        <div className="text-sm text-gray-500">
                          {format(new Date(comment.createdAt), "yyyy年MM月dd日 HH:mm")}
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-700 ml-13">{comment.content}</p>

                    {/* 返信 */}
                    {comment.replies && comment.replies.length > 0 && (
                      <div className="ml-13 mt-4 space-y-4">
                        {comment.replies.map((reply: any) => (
                          <div key={reply.id} className="bg-white rounded-lg p-3">
                            <div className="flex items-start gap-2 mb-2">
                              <div>
                                <div className="font-semibold text-sm">{reply.authorName}</div>
                                <div className="text-xs text-gray-500">
                                  {format(new Date(reply.createdAt), "yyyy年MM月dd日 HH:mm")}
                                </div>
                              </div>
                            </div>
                            <p className="text-gray-700 text-sm">{reply.content}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </div>
  )
}
