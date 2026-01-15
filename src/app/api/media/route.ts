import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { writeFile, mkdir } from "fs/promises"
import path from "path"
import { v4 as uuidv4 } from "uuid"
import sharp from "sharp"

// GET /api/media - メディア一覧取得
export async function GET() {
  const session = await auth()
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const media = await prisma.media.findMany({
    include: {
      uploadedBy: {
        select: {
          id: true,
          username: true,
          displayName: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  })

  return NextResponse.json(media)
}

// POST /api/media/upload - メディアアップロード
export async function POST(request: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    // ファイル情報
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const fileExt = path.extname(file.name)
    const filename = `${uuidv4()}${fileExt}`
    const uploadDir = path.join(process.cwd(), "public", "uploads")
    const filepath = path.join(uploadDir, filename)

    // ディレクトリ作成
    await mkdir(uploadDir, { recursive: true })

    // ファイル保存
    await writeFile(filepath, buffer)

    // 画像の場合はメタデータとサムネイル生成
    let width, height, thumbnailUrl
    if (file.type.startsWith("image/")) {
      const image = sharp(buffer)
      const metadata = await image.metadata()
      width = metadata.width
      height = metadata.height

      // サムネイル生成
      const thumbnailFilename = `thumb_${filename}`
      const thumbnailPath = path.join(uploadDir, thumbnailFilename)
      await image.resize(300, 300, { fit: "cover" }).toFile(thumbnailPath)
      thumbnailUrl = `/uploads/${thumbnailFilename}`
    }

    // データベースに保存
    const media = await prisma.media.create({
      data: {
        filename,
        originalFilename: file.name,
        mimeType: file.type,
        fileSize: file.size,
        width,
        height,
        url: `/uploads/${filename}`,
        thumbnailUrl,
        uploadedById: session.user.id,
      },
    })

    return NextResponse.json(media, { status: 201 })
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json(
      { error: "Failed to upload file" },
      { status: 500 }
    )
  }
}
