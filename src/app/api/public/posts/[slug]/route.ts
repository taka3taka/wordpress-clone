import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// GET /api/public/posts/[slug] - 公開投稿詳細取得
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params

    if (!slug) {
      return NextResponse.json({ error: "Slug is required" }, { status: 400 })
    }

    console.log('Fetching post with slug:', slug)

    const post = await prisma.post.findFirst({
      where: {
        slug,
        status: "PUBLISHED",
        publishedAt: {
          lte: new Date(),
        },
      },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            displayName: true,
            avatar: true,
            bio: true,
          },
        },
        categories: {
          include: {
            category: {
              select: {
                id: true,
                name: true,
                slug: true,
              },
            },
          },
        },
        tags: {
          include: {
            tag: {
              select: {
                id: true,
                name: true,
                slug: true,
              },
            },
          },
        },
        featuredImage: {
          select: {
            url: true,
            thumbnailUrl: true,
            altText: true,
          },
        },
        comments: {
          where: {
            status: "APPROVED",
            parentId: null,
          },
          include: {
            user: {
              select: {
                displayName: true,
                avatar: true,
              },
            },
            replies: {
              where: {
                status: "APPROVED",
              },
              include: {
                user: {
                  select: {
                    displayName: true,
                    avatar: true,
                  },
                },
              },
              orderBy: {
                createdAt: "asc",
              },
            },
          },
          orderBy: {
            createdAt: "desc",
          },
        },
      },
    })

    if (!post) {
      console.log('Post not found for slug:', slug)
      return NextResponse.json({ error: "Post not found" }, { status: 404 })
    }

    console.log('Post found:', post.id, post.title)
    return NextResponse.json({ post })
  } catch (error) {
    console.error("Failed to fetch public post:", error)
    const message = error instanceof Error ? error.message : String(error)
    return NextResponse.json(
      { error: "Failed to fetch post", detail: message },
      { status: 500 }
    )
  }
}
