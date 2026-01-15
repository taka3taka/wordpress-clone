"use client"

import { useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { useMedia, useUploadMedia, useDeleteMedia } from "@/hooks/use-media"
import { Upload, Trash2 } from "lucide-react"

export default function MediaPage() {
  const { data: mediaList, isLoading } = useMedia()
  const uploadMedia = useUploadMedia()
  const deleteMedia = useDeleteMedia()

  const onDrop = useCallback((acceptedFiles: File[]) => {
    acceptedFiles.forEach((file) => {
      const formData = new FormData()
      formData.append("file", file)
      uploadMedia.mutate(formData)
    })
  }, [uploadMedia])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".gif", ".webp"],
    },
    multiple: true,
  })

  const handleDelete = (id: string) => {
    if (confirm("このメディアを削除しますか？")) {
      deleteMedia.mutate(id)
    }
  }

  if (isLoading) {
    return <div className="text-center py-8">読み込み中...</div>
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">メディアライブラリ</h1>
      </div>

      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors mb-6 ${
          isDragActive
            ? "border-blue-500 bg-blue-50"
            : "border-gray-300 hover:border-gray-400 bg-white"
        }`}
      >
        <input {...getInputProps()} />
        <Upload className="w-16 h-16 mx-auto mb-4 text-gray-400" />
        {isDragActive ? (
          <p className="text-blue-600 text-lg">ファイルをドロップしてください</p>
        ) : (
          <div>
            <p className="text-gray-600 text-lg mb-2">
              ファイルをドラッグ＆ドロップ、またはクリックして選択
            </p>
            <p className="text-sm text-gray-500">
              対応形式: PNG, JPG, GIF, WebP
            </p>
          </div>
        )}
      </div>

      {uploadMedia.isPending && (
        <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded mb-6">
          アップロード中...
        </div>
      )}

      <div className="bg-white rounded-lg shadow p-6">
        {mediaList && mediaList.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {mediaList.map((media: any) => (
              <div
                key={media.id}
                className="relative group cursor-pointer rounded-lg overflow-hidden border hover:border-blue-500 transition-colors"
              >
                <div className="aspect-square bg-gray-100">
                  <img
                    src={media.thumbnailUrl || media.url}
                    alt={media.altText || media.originalFilename}
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  onClick={() => handleDelete(media.id)}
                  className="absolute top-2 right-2 p-2 bg-red-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="p-2 bg-white">
                  <p className="text-xs text-gray-600 truncate">
                    {media.originalFilename}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            メディアがありません
          </div>
        )}
      </div>
    </div>
  )
}
