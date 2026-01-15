import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

// GET /api/posts/[id] - 投稿詳細取得
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params

  const post = await prisma.post.findUnique({
    where: { id },
    include: {
      author: true,
      categories: {
        include: { category: true },
      },
      tags: {
        include: { tag: true },
      },
      featuredImage: true,
      meta: true,
    },
  })

  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 })
  }

  return NextResponse.json(post)
}

// PUT /api/posts/[id] - 投稿更新
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params

  try {
    const body = await request.json()

    // リビジョン保存
    const currentPost = await prisma.post.findUnique({
      where: { id },
    })

    if (currentPost) {
      await prisma.postRevision.create({
        data: {
          postId: currentPost.id,
          title: currentPost.title,
          content: currentPost.content,
          authorId: session.user.id,
        },
      })
    }

    // カテゴリーとタグの更新
    if (body.categoryIds) {
      await prisma.postCategory.deleteMany({
        where: { postId: id },
      })
      if (body.categoryIds.length > 0) {
        await prisma.postCategory.createMany({
          data: body.categoryIds.map((catId: string) => ({
            postId: id,
            categoryId: catId,
          })),
        })
      }
    }

    if (body.tagIds) {
      await prisma.postTag.deleteMany({
        where: { postId: id },
      })
      if (body.tagIds.length > 0) {
        await prisma.postTag.createMany({
          data: body.tagIds.map((tagId: string) => ({
            postId: id,
            tagId: tagId,
          })),
        })
      }
    }

    const post = await prisma.post.update({
      where: { id },
      data: {
        title: body.title,
        slug: body.slug,
        content: body.content,
        excerpt: body.excerpt,
        status: body.status,
        featuredImageId: body.featuredImageId,
        publishedAt: body.publishedAt ? new Date(body.publishedAt) : null,
      },
      include: {
        author: true,
        categories: {
          include: { category: true },
        },
        tags: {
          include: { tag: true },
        },
      },
    })

    return NextResponse.json(post)
  } catch (error) {
    console.error("Post update error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

// DELETE /api/posts/[id] - 投稿削除
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params

  await prisma.post.delete({
    where: { id },
  })

  return NextResponse.json({ message: "Post deleted" })
}
