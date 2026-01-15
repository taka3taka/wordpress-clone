"use client"

import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { useSettings, useUpdateSettings } from "@/hooks/use-settings"
import { Save } from "lucide-react"

export default function SettingsPage() {
  const { data: settings, isLoading } = useSettings()
  const updateSettings = useUpdateSettings()
  const { register, handleSubmit, reset } = useForm()

  useEffect(() => {
    if (settings) {
      reset(settings)
    }
  }, [settings, reset])

  const onSubmit = (data: any) => {
    updateSettings.mutate(data)
  }

  if (isLoading) {
    return <div className="text-center py-8">読み込み中...</div>
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">サイト設定</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-6">
          {/* 一般設定 */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">一般設定</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  サイトタイトル
                </label>
                <input
                  {...register("site_title")}
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="サイト名"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  キャッチフレーズ
                </label>
                <input
                  {...register("site_tagline")}
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="サイトの説明"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  サイトURL
                </label>
                <input
                  {...register("site_url")}
                  type="url"
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="https://example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  管理者メールアドレス
                </label>
                <input
                  {...register("admin_email")}
                  type="email"
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="admin@example.com"
                />
              </div>
            </div>
          </div>

          {/* 表示設定 */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">表示設定</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  1ページに表示する投稿数
                </label>
                <input
                  {...register("posts_per_page")}
                  type="number"
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="10"
                  min="1"
                  max="100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  日付形式
                </label>
                <select
                  {...register("date_format")}
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="yyyy/MM/dd">2025/12/11</option>
                  <option value="yyyy-MM-dd">2025-12-11</option>
                  <option value="MM/dd/yyyy">12/11/2025</option>
                  <option value="dd/MM/yyyy">11/12/2025</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  時刻形式
                </label>
                <select
                  {...register("time_format")}
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="HH:mm">24時間形式 (13:00)</option>
                  <option value="hh:mm a">12時間形式 (01:00 PM)</option>
                </select>
              </div>
            </div>
          </div>

          {/* コメント設定 */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">コメント設定</h2>
            <div className="space-y-4">
              <div className="flex items-center">
                <input
                  {...register("allow_comments")}
                  type="checkbox"
                  className="rounded mr-2"
                />
                <label className="text-sm">
                  新しい投稿へのコメントを許可する
                </label>
              </div>

              <div className="flex items-center">
                <input
                  {...register("comment_moderation")}
                  type="checkbox"
                  className="rounded mr-2"
                />
                <label className="text-sm">
                  コメントを承認制にする
                </label>
              </div>

              <div className="flex items-center">
                <input
                  {...register("require_name_email")}
                  type="checkbox"
                  className="rounded mr-2"
                />
                <label className="text-sm">
                  コメント投稿に名前とメールアドレスを必須にする
                </label>
              </div>
            </div>
          </div>

          {/* メディア設定 */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">メディア設定</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  サムネイルサイズ（幅）
                </label>
                <input
                  {...register("thumbnail_width")}
                  type="number"
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="300"
                  min="50"
                  max="2000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  サムネイルサイズ（高さ）
                </label>
                <input
                  {...register("thumbnail_height")}
                  type="number"
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="300"
                  min="50"
                  max="2000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  最大アップロードサイズ（MB）
                </label>
                <input
                  {...register("max_upload_size")}
                  type="number"
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="10"
                  min="1"
                  max="100"
                />
              </div>
            </div>
          </div>

          {/* 保存ボタン */}
          <div className="bg-white rounded-lg shadow p-6">
            {updateSettings.isSuccess && (
              <div className="mb-4 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg">
                設定を保存しました
              </div>
            )}
            {updateSettings.isError && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
                設定の保存に失敗しました
              </div>
            )}
            <button
              type="submit"
              disabled={updateSettings.isPending}
              className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {updateSettings.isPending ? "保存中..." : "変更を保存"}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
